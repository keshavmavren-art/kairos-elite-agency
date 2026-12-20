export function BrandLogo({ className = '', showSub = false }) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="10"
          fill="#0F1F18"
          stroke="rgba(16, 185, 129, 0.55)"
          strokeWidth="1.25"
        />
        <path
          d="M12.5 10.5V25.5"
          stroke="#F2F0EB"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M23.5 10.5L14.5 18L23.5 25.5"
          stroke="#F2F0EB"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="18" r="2.2" fill="#10B981" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="text-[14px] font-bold tracking-[0.14em] text-[#F2F0EB]">
          KAIROS ELITE
        </span>
        {showSub && (
          <span className="mt-1 text-[11px] font-normal text-[#9AA59F]">
            Gurugram &middot; Delhi NCR
          </span>
        )}
      </span>
    </span>
  )
}
