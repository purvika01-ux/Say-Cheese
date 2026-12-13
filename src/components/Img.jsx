// Responsive, lazy-loaded image served from the Unsplash CDN
// (auto WebP/AVIF, cropped to the needed size).

const url = (id, w, ratio, focusY) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${
    ratio ? `&h=${Math.round(w * ratio)}` : ''
  }${focusY != null ? `&crop=focalpoint&fp-x=0.5&fp-y=${focusY}` : ''}&q=88`

// A local photo in /public/images saved as <name>-600/-900/-1200.webp
const LOCAL_WIDTHS = [600, 900, 1200]

export default function Img({
  id,
  src, // local photo base path, e.g. '/images/power-smile' (used instead of id)
  alt,
  ratio, // height / width; omit to keep the original crop
  focusY, // 0 = keep the top, 1 = keep the bottom when cropping (Unsplash only)
  widths = [400, 700, 1000, 1400],
  sizes = '100vw',
  eager = false,
  className = '',
  ...rest
}) {
  if (src) {
    return (
      <img
        src={`${src}-${LOCAL_WIDTHS[0]}.webp`}
        srcSet={LOCAL_WIDTHS.map((w) => `${src}-${w}.webp ${w}w`).join(', ')}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
        {...rest}
      />
    )
  }
  const base = widths[1] ?? widths[0]
  return (
    <img
      src={url(id, base, ratio, focusY)}
      srcSet={widths.map((w) => `${url(id, w, ratio, focusY)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      width={base}
      height={ratio ? Math.round(base * ratio) : undefined}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={className}
      {...rest}
    />
  )
}
