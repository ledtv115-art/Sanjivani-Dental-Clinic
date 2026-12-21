interface ClinicLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function ClinicLogo({ variant = "dark", compact = false }: ClinicLogoProps) {
  const isLight = variant === "light";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "bg-white/15 ring-1 ring-white/25"
            : "bg-gradient-to-br from-medicalBlue to-aquaTeal shadow-float"
        }`}
        aria-hidden="true"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 4.2C10.1 4.2 8.7 3.2 7.1 3.7C5.1 4.3 4.1 6.6 4.6 9.1C5.1 11.4 5.9 13.7 6.6 16.5C7 18.2 7.5 20.4 8.8 20.6C9.9 20.7 10.3 18.8 10.7 17.1C11 15.8 11.4 15.1 12 15.1C12.6 15.1 13 15.8 13.3 17.1C13.7 18.8 14.1 20.7 15.2 20.6C16.5 20.4 17 18.2 17.4 16.5C18.1 13.7 18.9 11.4 19.4 9.1C19.9 6.6 18.9 4.3 16.9 3.7C15.3 3.2 13.9 4.2 12 4.2Z"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.8 9.2C9.7 10.2 10.8 10.7 12 10.7C13.2 10.7 14.3 10.2 15.2 9.2"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[17px] font-bold tracking-tight ${
            isLight ? "text-white" : "text-deepNavy"
          }`}
        >
          Sanjivani
        </span>
        {!compact && (
          <span
            className={`font-secondary mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] ${
              isLight ? "text-iceBlue/85" : "text-aquaTeal"
            }`}
          >
            Dental Clinic
          </span>
        )}
      </span>
    </span>
  );
}
