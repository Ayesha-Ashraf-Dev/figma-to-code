export default function CheckoutHeader() {
  return (
    <header className="box-border flex h-[53px] self-stretch shrink-0 z-[1] items-center justify-center bg-[#F6FBFB] border-b border-[rgba(213,224,226,0.6)] backdrop-blur-[4px]">
      <div className="w-[88%] lg:w-[71%] h-full flex items-center justify-between px-2">
        <button
          type="button"
          className="flex items-center gap-2 bg-transparent border-0 p-0 text-[var(--color-neutral-700)] cursor-pointer"
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "20px",
            letterSpacing: "0px",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M8 12.6667L3.33333 8L8 3.33333"
              stroke="#57666B"
              strokeWidth="1.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12.6667 8H3.33333"
              stroke="#57666B"
              strokeWidth="1.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Back to trip</span>
        </button>

        <div
          className="flex items-center gap-1.5 text-[var(--color-neutral-700)]"
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "20px",
            letterSpacing: "0px",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M3.33333 7.33333H12.6667C13.4026 7.33333 14 7.93078 14 8.66667V13.3333C14 14.0692 13.4026 14.6667 12.6667 14.6667H3.33333C2.59745 14.6667 2 14.0692 2 13.3333V8.66667C2 7.93078 2.59745 7.33333 3.33333 7.33333V7.33333"
              stroke="#57666B"
              strokeWidth="1.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4.66663 7.33333V4.66667C4.66663 2.82695 6.16024 1.33333 7.99996 1.33333C9.83968 1.33333 11.3333 2.82695 11.3333 4.66667V7.33333"
              stroke="#57666B"
              strokeWidth="1.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Secure checkout</span>
        </div>
      </div>
    </header>
  );
}