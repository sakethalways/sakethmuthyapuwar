/** Hand-drawn "S" mark: a looping pencil stroke with a marigold dot. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M45 15c-6-6-21-6-24 3-3 10 22 10 23 22 1 11-17 14-26 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M43 13c-5-3-14-4-19 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45" />
      <circle cx="50" cy="50" r="4.5" fill="#FFB400" />
    </svg>
  );
}
