/** Hoa hồi tám cánh: họa tiết nhận diện của dự án. */
export function StarAnise({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 -7C-9 -17 -8 -32 0 -46C8 -32 9 -17 0 -7Z" />
          <ellipse cx="0" cy="-22" rx="2.6" ry="5.5" fill="currentColor" stroke="none" />
        </g>
      ))}
      <circle r="4" fill="currentColor" stroke="none" />
    </svg>
  );
}
