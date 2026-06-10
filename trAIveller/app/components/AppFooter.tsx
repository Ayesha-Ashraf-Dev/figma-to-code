export default function AppFooter() {
  return (
    <footer className="mt-auto border-t border-[rgba(0,0,0,0.1)] bg-white">
      <div className="mx-0 flex h-[112px] w-full flex-col items-start gap-4 px-6 py-4 min-[700px]:mx-auto min-[700px]:h-[64px] min-[700px]:max-w-[744px] min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between min-[700px]:gap-6 lg:max-w-none lg:px-[71px]">
        <div className="flex w-full items-center justify-between min-[700px]:contents">
          <div className="flex items-center gap-2 min-w-0">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="32" height="32" rx="14" fill="#1E3A5F" />
              <path
                d="M19.8667 20.8L18.6667 15.3333L21 13C22 12 22.3333 10.6667 22 10C21.3333 9.66667 20 10 19 11L16.6667 13.3333L11.2 12.1333C10.8667 12.0667 10.6 12.2 10.4667 12.4667L10.2667 12.8C10.1333 13.1333 10.2 13.4667 10.4667 13.6667L14 16L12.6667 18H10.6667L10 18.6667L12 20L13.3333 22L14 21.3333V19.3333L16 18L18.3333 21.5333C18.5333 21.8 18.8667 21.8667 19.2 21.7333L19.5333 21.6C19.8 21.4 19.9333 21.1333 19.8667 20.8V20.8"
                stroke="white"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div
              className="flex items-center text-[18px] leading-none whitespace-nowrap"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              <span className="font-normal text-[var(--color-primary-700)]">Tr</span>
              <span className="font-normal text-[var(--color-yellow-600)]">AI</span>
              <span className="font-normal text-[var(--color-primary-700)]">veller.ai</span>
            </div>
          </div>

          <button
            type="button"
            className="order-2 font-[var(--font-inter)] text-[16px] leading-4 font-normal text-[rgba(0,0,0,0.5)] whitespace-nowrap min-[600px]:order-3"
          >
            For agencies
          </button>
        </div>

        <p className="order-3 font-[var(--font-inter)] text-[16px] leading-4 font-normal text-[rgba(0,0,0,0.5)] text-left min-[600px]:order-2 min-[600px]:text-center">
          © 2026 TrAIveller.ai · Stop searching. Start deciding.
        </p>
      </div>
    </footer>
  );
}