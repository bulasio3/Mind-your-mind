import type { ReactNode } from 'react'

type SkeletonProps = { variant?: 'cards' | 'directory' | 'article' | 'stories'; count?: number; label?: string }
export default function PageSkeleton({ variant='cards', count=3, label='Loading content' }: SkeletonProps) {
  const cards = Array.from({ length: count }, (_, i) => i)
  return <section className={'page-skeleton page-skeleton-'+variant} role="status" aria-label={label} aria-busy="true">
    <span className="page-skeleton-sr">{label}</span>
    {variant==='article' ? <><div className="skeleton-line skeleton-short"/><div className="skeleton-line skeleton-title"/><div className="skeleton-line skeleton-medium"/><div className="skeleton-line"/><div className="skeleton-line skeleton-wide"/><div className="skeleton-line"/><div className="skeleton-line skeleton-medium"/><div className="skeleton-block"/></> :
    <div className="page-skeleton-grid">{cards.map(i=><article className="skeleton-card" key={i}>{variant==='stories'&&<div className="skeleton-media"/>}<div className="skeleton-line skeleton-short"/><div className="skeleton-line skeleton-title"/><div className="skeleton-line"/><div className="skeleton-line skeleton-medium"/><div className="skeleton-line skeleton-action"/></article>)}</div>}
  </section>
}
