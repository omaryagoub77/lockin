import SpecularButton from './SpecularButton.jsx';

export default function SiteActionButton({
  children,
  className = '',
  size = 'md',
  ...props
}) {
  return (
    <SpecularButton
      {...props}
      className={`site-action-button${className ? ` ${className}` : ''}`}
      size={size}
      radius={40}
      tint="#10b91c"
      tintOpacity={0.04}
      textColor="#f5f5f5"
      lineColor="#10b930"
      baseColor="#525252"
      intensity={2}
      idleIntensity={0.35}
      shineSize={10}
      shineFade={34}
      thickness={1.2}
      glow={1.5}
      followMouse
      proximity={250}
    >
      {children}
    </SpecularButton>
  );
}
