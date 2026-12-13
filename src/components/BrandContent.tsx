/** Logo mark and wordmark, shared by every header and footer. */
export default function BrandContent() {
  return <>
    <img className="brand-logo" src="/logo.svg" alt="" width={44} height={44} />
    <span className="brand-copy"><strong>Mind Your Mind</strong><small>Heal · Grow · Thrive</small></span>
  </>
}
