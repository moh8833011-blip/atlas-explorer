export function CardSkeleton() {
  return (
    <div className="skeleton" aria-hidden="true">
      <div className="sk sk--media" />
      <div className="sk sk--line" style={{ width: '40%' }} />
      <div className="sk sk--line" style={{ width: '70%', height: 18 }} />
      <div className="sk sk--line" />
      <div className="sk sk--line short" />
    </div>
  )
}

export function CardSkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid--3" aria-label="Loading destinations" aria-busy="true">
      {Array.from({ length: count }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  )
}
