// A price in the site's price style: DM Sans, with the rupee sign drawn slightly
// smaller than the digits so the number leads. Used on the menu, cart and checkout.
export default function Amount({ value, className = '' }) {
  return (
    <span className={`font-sans tabular-nums ${className}`}>
      <span className="mr-[0.04em] text-[0.8em] font-semibold">₹</span>
      {Number(value).toLocaleString('en-IN')}
    </span>
  )
}
