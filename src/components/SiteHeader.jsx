import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { platforms } from '../config/downloads.js';
import SiteBrand from './SiteBrand.jsx';
import { ArrowUpRight, CloseIcon, MenuIcon } from './icons.jsx';
import SiteActionButton from './SiteActionButton.jsx';
import { liquidGlassConfig } from '../config/liquidGlassConfig.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';
import './SiteHeader.css';

const links = [
  { href: '#top', label: 'Home' },
  { href: '#product', label: 'Product' },
  { href: '#windows', label: 'Windows' },
  { href: '#how', label: 'How it works' },
];

// Encode the normal of a rounded lens in the red and green displacement
// channels. Only the sampling distance changes during scroll.
function GlassRefraction() {
  const mapRef = useRef(null);
  const lensRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { refractionStrength, scrollStrength } = liquidGlassConfig;

  useLayoutEffect(() => {
    const map = mapRef.current;
    const header = map.closest('header');
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return;

    const draw = () => {
      const width = header.clientWidth;
      const height = header.clientHeight;
      if (!width || !height || (width === canvas.width && height === canvas.height)) return;
      canvas.width = width;
      canvas.height = height;
      const pixels = context.createImageData(width, height);
      const radius = height / 2;
      for (let x = 0; x < width; x++) {
        const dx = (x - Math.max(radius, Math.min(x, width - radius))) / radius;
        const wave = Math.sin(x / 54);
        for (let y = 0; y < height; y++) {
          const dy = (y + 0.5 - radius) / radius;
          const r2 = Math.min(1, dx * dx + dy * dy);
          const bend = 0.34 + 0.64 * r2;
          const i = (y * width + x) * 4;
          pixels.data[i] = 128 - 127 * (dx * bend + 0.22 * dy * wave);
          pixels.data[i + 1] = 128 - 127 * (dy * bend + 0.18 * (1 - r2) * wave);
          pixels.data[i + 3] = 255;
        }
      }
      context.putImageData(pixels, 0, 0);
      map.setAttribute('href', canvas.toDataURL());
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const lens = lensRef.current;
    lens.setAttribute('scale', refractionStrength);
    if (reduceMotion) return;

    let previousY = window.scrollY;
    let boost = 0;
    let frame = 0;
    let last = 0;
    const tick = now => {
      const dt = Math.max(0, now - last);
      last = now;
      boost *= Math.exp(-dt / 180);
      if (boost < 0.01) boost = 0;
      lens.setAttribute('scale', refractionStrength + boost * (scrollStrength - refractionStrength));
      frame = boost ? requestAnimationFrame(tick) : 0;
    };
    const bend = () => {
      const distance = Math.abs(window.scrollY - previousY);
      previousY = window.scrollY;
      boost = Math.min(1, boost + distance / 120);
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    window.addEventListener('scroll', bend, { passive: true });
    return () => {
      window.removeEventListener('scroll', bend);
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion, refractionStrength, scrollStrength]);

  return (
    <svg className="site-header__filters" aria-hidden="true" focusable="false">
      <defs>
        <filter id="lockin-glass-refraction" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={mapRef} preserveAspectRatio="none" result="lens" />
          <feDisplacementMap
            ref={lensRef}
            in="SourceGraphic"
            in2="lens"
            scale={refractionStrength}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

function SiteHeader() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);
  const [open, setOpen] = useState(false);
  const [mobileViewport, setMobileViewport] = useState(
    () => window.matchMedia('(max-width: 1000px)').matches,
  );
  const [activeLink, setActiveLink] = useState('#top');
  const indicatorRef = useRef(null);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const navRef = useRef(null);
  const linkRefs = useRef(new Map());
  const activeRef = useRef('#top');
  const navIntentRef = useRef(null);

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
        setScrolled(window.scrollY > 0);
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
        if (node.getBoundingClientRect().top <= line + 1) candidate = href;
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
        const arrived = intent.href === '#top'
          ? window.scrollY < 8
          : node && Math.abs(node.getBoundingClientRect().top - padding) < 8;
        if (arrived || performance.now() > intent.until) navIntentRef.current = null;
        return;
      }

      // Forward changes happen exactly at the reading line, which is also the
      // anchor landing point. A one-sided dead band only holds the current link
      // through tiny backward scrolls, so hysteresis prevents flicker without
      // delaying the next section's activation.
      const line = readingLine();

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

  useLayoutEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    const link = linkRefs.current.get(activeLink);
    if (!nav || !indicator || !link) return undefined;

    let mounted = true;
    const updateIndicator = () => {
      if (!mounted) return;
      const navRect = nav.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      if (!linkRect.width || !linkRect.height) {
        indicator.style.opacity = '0';
        return;
      }
      // DOMRects include CSS zoom. The indicator uses local CSS pixels.
      const scale = navRect.width / parseFloat(getComputedStyle(nav).width) || 1;
      const x = (linkRect.left - navRect.left) / scale;
      const y = (linkRect.top - navRect.top) / scale;
      // Apply the measurement before paint, including on a zoom change.
      indicator.style.width = `${linkRect.width / scale}px`;
      indicator.style.height = `${linkRect.height / scale}px`;
      indicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      indicator.style.opacity = '1';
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
  }, [activeLink]);

  useLayoutEffect(() => {
    if (!open) return undefined;

    const bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const menu = menuRef.current;
    menu.scrollTop = 0;
    menu.querySelector('a[href]')?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const candidates = [
        toggleRef.current?.closest('header')?.querySelector('.site-brand'),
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
    <div
      role={open ? 'dialog' : undefined}
      aria-modal={open || undefined}
      aria-label={open ? 'Site menu' : undefined}
    >
      <header className="site-header" data-scrolled={scrolled}>
        {/* Real optical filters: they bend the backdrop image, not just blur it. */}
        <GlassRefraction />

        {/* A restrained surface tint sits above the full-pane refraction. */}
        <div className="site-header__glass" aria-hidden="true" />

        <div className="site-header__inner">
          <SiteBrand onClick={closeMenu} />

          <nav ref={navRef} className="site-nav" aria-label="Primary">
            <span ref={indicatorRef} className="site-nav__indicator" aria-hidden="true" />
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
                    aria-current={activeLink === link.href ? 'location' : undefined}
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
              <SiteActionButton className="header-cta" size="sm" href="#download">
                Downloads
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
                    aria-current={activeLink === link.href ? 'location' : undefined}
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
            <span>{platforms}</span>
            <a className="text-link" href="#download" onClick={closeMenu}>
              Downloads <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(SiteHeader);
