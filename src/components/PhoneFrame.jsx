import { memo } from 'react';
import './PhoneFrame.css';

function PhoneFrame({ src, alt, className = '', priority = false, style, surfaceRef }) {
  return (
    <figure className={`phone ${className}`.trim()} style={style} ref={surfaceRef}>
      <div className="phone__screen">
        <img
          src={src}
          alt={alt}
          width="788"
          height="1712"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          draggable="false"
        />
      </div>
    </figure>
  );
}

export default memo(PhoneFrame);
