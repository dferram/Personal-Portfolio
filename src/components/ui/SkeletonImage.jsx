import { useEffect, useMemo, useRef, useState } from 'react';

// Para assets de Cloudinary deriva un placeholder diminuto y difuminado
// (LQIP estilo Medium): la misma imagen a ~48px + blur fuerte cubre el
// espacio mientras llega la versión completa.
function lqip(src) {
  if (typeof src !== 'string') return null;
  const m = src.match(
    /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload)\/[^/]+\/(.+)$/
  );
  return m ? `${m[1]}/w_48,e_blur:1600,q_auto:low,f_auto/${m[2]}` : null;
}

export default function SkeletonImage({
  src,
  alt = '',
  className = '',
  wrapperClassName = '',
  tinyClassName,
  minHeight,
  minWidth,
  onLoad,
  onError,
  ...imgProps
}) {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const ref = useRef(null);
  const loaded = loadedSrc === src;
  const tiny = useMemo(() => lqip(src), [src]);

  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoadedSrc(src);
  }, [src]);

  const handleLoad = (e) => {
    setLoadedSrc(src);
    onLoad?.(e);
  };

  const handleError = (e) => {
    setLoadedSrc(src);
    onError?.(e);
  };

  return (
    <span
      className={`relative block overflow-hidden ${loaded ? '' : 'skeleton'} ${wrapperClassName}`}
      style={
        !loaded && (minHeight || minWidth)
          ? { minHeight, minWidth }
          : undefined
      }
    >
      {tiny && !loaded && (
        <img
          src={tiny}
          alt=""
          aria-hidden="true"
          className={
            tinyClassName ??
            'absolute inset-0 h-full w-full scale-110 object-cover'
          }
        />
      )}
      <img
        ref={ref}
        src={src}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        className={`${className} ${loaded ? 'opacity-100' : 'opacity-0'}`}
        {...imgProps}
        style={{
          transition:
            'opacity 700ms ease-out, transform 600ms cubic-bezier(0.25, 0.1, 0.25, 1)',
          ...imgProps.style,
        }}
      />
    </span>
  );
}
