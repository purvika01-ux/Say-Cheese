// Responsive, lazy-loaded image served from the Unsplash CDN
// (auto WebP/AVIF, cropped to the needed size).

const url = (id, w, ratio) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${
    ratio ? `&h=${Math.round(w * ratio)}` : ''
  }&q=75`

export default function Img({
  id,
  alt,
  ratio, // height / width; omit to keep the original crop
  widths = [400, 700, 1000, 1400],
  sizes = '100vw',
  eager = false,
  className = '',
  ...rest
}) {
  const base = widths[1] ?? widths[0]
  return (
    <img
      src={url(id, base, ratio)}
      srcSet={widths.map((w) => `${url(id, w, ratio)} ${w}w`).join(', ')}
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
