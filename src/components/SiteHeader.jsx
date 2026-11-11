import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import SiteBrand from './SiteBrand.jsx';
import { ArrowUpRight, CloseIcon, MenuIcon } from './icons.jsx';
import SiteActionButton from './SiteActionButton.jsx';
import { liquidGlassConfig } from '../config/liquidGlassConfig.js';
import './SiteHeader.css';

const links = [
  { href: '#top', label: 'Home' },
  { href: '#product', label: 'Product' },
  { href: '#how', label: 'About the app' },
];

function SiteHeader({ productInView }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileViewport, setMobileViewport] = useState(
    () => window.matchMedia('(max-width: 1000px)').matches,
  );
  const [activeLink, setActiveLink] = useState('#top');
  const [indicator, setIndicator] = useState({ x: 0, y: 0, width: 0, height: 0, ready: false });
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const navRef = useRef(null);
  const linkRefs = useRef(new Map());
  const activeRef = useRef('#top');
  const navIntentRef = useRef(null);
  const scheduleActiveLinkUpdateRef = useRef(null);
  const productInViewRef = useRef(productInView);
  productInViewRef.current = productInView;
  const currentActiveLink = productInView ? '#product' : activeLink;

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1000px)');
    const updateViewport = () => setMobileViewport(media.matches);
    media.addEventListener('change', updateViewport);
    return () => media.removeEventListener('change', updateViewport);
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 18);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const observedSections = new Set();
    let observer;
    let frame = 0;
    let alive = true;

    // Nav targets in document order. The tour's step sections are nested inside
    // #product, so treating them as checkpoints (rather than asking which box
    // contains a fixed line) keeps the parent from stealing the active state.
    const targets = () =>
      links
        .map(({ href }) => ({ href, node: document.querySelector(href) }))
        .filter(({ node }) => node);

    // Reading line matches the exact point where smooth anchor navigation lands
    // a section (scroll-padding-top), just below the floating header. A link
    // only takes over when its section top has reached that line, which keeps
    // the next section from stealing the active state while the previous one
    // is still being viewed.
    const headerInset = () => {
      const bottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 76;
      return Math.min(Math.round(bottom + 8), Math.round(window.innerHeight * 0.3));
    };
    const readingLine = () => {
      const top = headerInset();
      const anchorInset = Number.parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      return Math.min(
        Math.max(Number.isFinite(anchorInset) ? anchorInset : top, top),
        Math.round(window.innerHeight * 0.3),
      );
    };
    const sectionAt = (line) => {
      let candidate = '';
      targets().forEach(({ href, node }) => {
        if (node.getBoundingClientRect().top <= line) candidate = href;
      });
      return candidate;
    };

    const apply = (next) => {
      if (!alive || next === activeRef.current) return;
      activeRef.current = next;
      setActiveLink(next);
    };

    const updateActiveLink = () => {
      frame = 0;

      // While an anchor click is smooth-scrolling, hold the chosen link so the
      // indicator never flickers through intermediate sections.
      const intent = navIntentRef.current;
      if (intent) {
        apply(intent.href);
        const node = document.querySelector(intent.href);
        const padding =
          Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const arrived = node && Math.abs(node.getBoundingClientRect().top - padding) < 8;
        if (arrived || performance.now() > intent.until) navIntentRef.current = null;
        return;
      }

      // Forward changes happen exactly at the reading line, which is also the
      // anchor landing point. A one-sided dead band only holds the current link
      // through tiny backward scrolls, so hysteresis prevents flicker without
      // delaying the next section's activation.
      const line = readingLine();
      if (productInViewRef.current) return;

      const band = 28;
      const base = sectionAt(line);
      const lower = sectionAt(line + band);
      const next =
        base === activeRef.current
          ? base
          : lower === activeRef.current && base !== ''
            ? activeRef.current
            : base;
      apply(next);
    };

    const scheduleActiveLinkUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(updateActiveLink);
    };
    scheduleActiveLinkUpdateRef.current = scheduleActiveLinkUpdate;

    const connectObserver = () => {
      observer?.disconnect();
      const top = headerInset();
      const bottom = Math.max(0, Math.round(window.innerHeight - readingLine() - 24));
      observer = new IntersectionObserver(scheduleActiveLinkUpdate, {
        rootMargin: `-${top}px 0px -${bottom}px 0px`,
        threshold: [0, 0.15, 0.4, 0.7, 1],
      });
      observedSections.forEach((section) => observer.observe(section));
      scheduleActiveLinkUpdate();
    };

    const observeSections = () => {
      targets().forEach(({ node }) => {
        if (observedSections.has(node)) return;
        observedSections.add(node);
        observer?.observe(node);
      });
      scheduleActiveLinkUpdate();
    };

    // Any direct manual input cancels a pending anchor navigation.
    const cancelNavigationIntent = () => {
      if (!navIntentRef.current) return;
      navIntentRef.current = null;
      scheduleActiveLinkUpdate();
    };

    connectObserver();
    observeSections();
    const mutationObserver = new MutationObserver(observeSections);
    mutationObserver.observe(document.querySelector('main') ?? document.body, {
      childList: true,
      subtree: true,
    });
    window.addEventListener('resize', connectObserver);
    window.addEventListener('scroll', scheduleActiveLinkUpdate, { passive: true });
    window.addEventListener('wheel', cancelNavigationIntent, { passive: true });
    window.addEventListener('touchstart', cancelNavigationIntent, { passive: true });
    window.addEventListener('keydown', cancelNavigationIntent);

    return () => {
      alive = false;
      scheduleActiveLinkUpdateRef.current = null;
      mutationObserver.disconnect();
      observer?.disconnect();
      window.removeEventListener('resize', connectObserver);
      window.removeEventListener('scroll', scheduleActiveLinkUpdate);
      window.removeEventListener('wheel', cancelNavigationIntent);
      window.removeEventListener('touchstart', cancelNavigationIntent);
      window.removeEventListener('keydown', cancelNavigationIntent);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!productInView) scheduleActiveLinkUpdateRef.current?.();
  }, [productInView]);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const link = linkRefs.current.get(currentActiveLink);
    if (!nav || !link) return undefined;

    let mounted = true;
    const updateIndicator = () => {
      if (!mounted) return;
      const navRect = nav.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      if (!linkRect.width || !linkRect.height) {
        setIndicator((current) => ({ ...current, width: 0, height: 0, ready: false }));
        return;
      }
      setIndicator({
        x: linkRect.left - navRect.left,
        y: linkRect.top - navRect.top,
        width: linkRect.width,
        height: linkRect.height,
        ready: true,
      });
    };

    updateIndicator();
    const frame = requestAnimationFrame(updateIndicator);
    const resizeObserver = new ResizeObserver(updateIndicator);
    resizeObserver.observe(nav);
    linkRefs.current.forEach((item) => resizeObserver.observe(item));
    window.addEventListener('resize', updateIndicator);
    document.fonts?.ready.then(() => {
      if (mounted) updateIndicator();
    });
    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateIndicator);
    };
  }, [currentActiveLink]);

  useEffect(() => {
    if (!open) return undefined;

    const bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFirstLink = () => {
      const link = menuRef.current?.querySelector('a[href]');
      if (!link) return;
      link.focus({ preventScroll: true });
      if (document.activeElement !== link) {
        window.setTimeout(() => link.focus({ preventScroll: true }), 140);
      }
    };
    const focusTimer = window.setTimeout(focusFirstLink, 120);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const candidates = [
        toggleRef.current,
        ...(menuRef.current?.querySelectorAll('a[href], button:not([disabled])') ?? []),
      ].filter((node) => node && node.offsetParent !== null);

      if (candidates.length === 0) return;
      const first = candidates[0];
      const last = candidates[candidates.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const media = window.matchMedia('(min-width: 1001px)');
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [open]);

  const closeMenu = () => setOpen(false);

  // Native hash navigation still does the smooth scrolling (scroll-behavior +
  // scroll-padding-top). This only pins the active link until the scroll lands.
  const handleNavClick = (href) => {
    navIntentRef.current = { href, until: performance.now() + 1800 };
    activeRef.current = href;
    setActiveLink(href);
  };

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        {/* Real optical filters: they bend the backdrop image, not just blur it. */}
        <svg className="site-header__filters" aria-hidden="true" focusable="false">
          <defs>
            <filter
              id="lockin-glass-refraction"
              x="-12%"
              y="-40%"
              width="124%"
              height="180%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.0016 0.0048"
                numOctaves="2"
                seed="7"
                result="warp"
              />
              <feGaussianBlur in="warp" stdDeviation="0.7" result="softWarp" />
              <feComponentTransfer in="softWarp" result="warpMap">
                <feFuncR type="linear" slope="1.4" intercept="-0.2" />
                <feFuncG type="linear" slope="1.4" intercept="-0.2" />
              </feComponentTransfer>
              <feDisplacementMap
                in="SourceGraphic"
                in2="warpMap"
                scale={liquidGlassConfig.refractionStrength}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>

          </defs>
        </svg>

        {/* A restrained surface tint sits above the full-pane refraction. */}
        <div className="site-header__glass" aria-hidden="true" />

        <div className="site-header__inner">
          <SiteBrand />

          <nav ref={navRef} className="site-nav" aria-label="Primary">
            <span
              className="site-nav__indicator"
              aria-hidden="true"
              style={{
                width: `${indicator.width}px`,
                height: `${indicator.height}px`,
                transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
                opacity: indicator.ready ? 1 : 0,
              }}
            />
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    className="site-nav__link"
                    ref={(node) => {
                      if (node) linkRefs.current.set(link.href, node);
                      else linkRefs.current.delete(link.href);
                    }}
                    href={link.href}
                    aria-current={currentActiveLink === link.href ? 'location' : undefined}
                    onClick={() => handleNavClick(link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            {!mobileViewport && (
              <SiteActionButton className="header-cta" size="sm" href="#product">
                See the app
                <ArrowUpRight size={14} />
              </SiteActionButton>
            )}
            {mobileViewport && (
              <button
                ref={toggleRef}
                type="button"
                className="menu-toggle"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((value) => !value)}
              >
                <span>{open ? 'Close' : 'Menu'}</span>
                {open ? <CloseIcon size={17} /> : <MenuIcon size={17} />}
              </button>
            )}
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className={`mobile-menu${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal={open ? 'true' : undefined}
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-menu__inner container">
          <p className="mobile-menu__label">Menu</p>
          <nav aria-label="Mobile primary">
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={currentActiveLink === link.href ? 'location' : undefined}
                    onClick={() => {
                      closeMenu();
                      handleNavClick(link.href);
                    }}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu__foot">
            <span>Lockin for Android</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default memo(SiteHeader);
