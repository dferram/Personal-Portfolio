export default function Skeleton({ className = '', delay = 0, style }) {
  return (
    <span
      aria-hidden="true"
      className={`skeleton inline-block ${className}`}
      style={{
        ...(delay ? { '--skeleton-delay': `${delay}ms` } : null),
        ...style,
      }}
    />
  );
}
