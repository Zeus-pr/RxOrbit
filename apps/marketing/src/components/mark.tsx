export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-label="RxOrbit">
      <path
        fill="#000000"
        d="M129.05 10.60A94 94 0 1 1 70.95 10.60L81.46 42.94A60 60 0 1 0 118.54 42.94Z"
      />
      <circle cx="100" cy="23" r="16" fill="#9A4332" />
    </svg>
  );
}
