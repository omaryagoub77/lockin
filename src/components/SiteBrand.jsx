import logoMark from '../assets/brand/lockin-mark.png';
import TrueFocus from './TrueFocus.jsx';

export default function SiteBrand({ onClick }) {
  return (
    <a className="site-brand" href="#top" aria-label="True Focus — back to top" onClick={onClick}>
      <img className="site-brand__logo" src={logoMark} alt="" width="136" height="200" />
      <TrueFocus
        sentence="True Focus"
        manualMode={false}
        focusStyle="brackets"
        easing="smooth"
        order="sequential"
        blurAmount={5}
        focusScale={1}
        unfocusedOpacity={1}
        borderColor="#10b930"
        cornerSize={16}
        borderWidth={3}
        animationDuration={0.5}
        pauseBetweenAnimations={1}
        highlightColor="#5bff89"
      />
    </a>
  );
}
