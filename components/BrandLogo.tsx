export function BrandLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#059669" />
      <path
        d="M11 13.5C11 12.1193 12.1193 11 13.5 11H26.5C27.8807 11 29 12.1193 29 13.5V19C29 25.0751 24.0751 30 18 30H13.5C12.1193 30 11 28.8807 11 27.5V13.5Z"
        fill="white"
        fillOpacity="0.96"
      />
      <path
        d="M16 16.5H22.25C23.7688 16.5 25 17.7312 25 19.25C25 20.7688 23.7688 22 22.25 22H18.5V25.5"
        stroke="#059669"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
