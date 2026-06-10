import Image from "next/image";

type DetailItem = {
  label: string;
  value: string;
  icon: "trip" | "dates" | "confirmation";
};

type StepItem = {
  id: number;
  title: string;
  description: string;
};

const detailItems: DetailItem[] = [
  { label: "Trip", value: "Lisbon, Portugal", icon: "trip" },
  { label: "Dates", value: "2026-06-12 to 2026-06-19", icon: "dates" },
  { label: "Confirmation", value: "Sent to your inbox", icon: "confirmation" },
];

const nextSteps: StepItem[] = [
  {
    id: 1,
    title: "Check your email",
    description: "We sent your e-ticket and booking details.",
  },
  {
    id: 2,
    title: "Save your reference",
    description: "Keep TRV-5BYBA1 handy for check-in.",
  },
  {
    id: 3,
    title: "Check in online",
    description: "Available 24 hours before departure.",
  },
];

function MiniIconBadge({ icon }: { icon: DetailItem["icon"] }) {
  const iconSvg = {
    trip: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M11.8667 12.8L10.6667 7.33333L13 5C14 4 14.3333 2.66667 14 2C13.3333 1.66667 12 2 11 3L8.66667 5.33333L3.2 4.13333C2.86667 4.06667 2.6 4.2 2.46667 4.46667L2.26667 4.8C2.13333 5.13333 2.2 5.46667 2.46667 5.66667L6 8L4.66667 10H2.66667L2 10.6667L4 12L5.33333 14L6 13.3333V11.3333L8 10L10.3333 13.5333C10.5333 13.8 10.8667 13.8667 11.2 13.7333L11.5333 13.6C11.8 13.4 11.9333 13.1333 11.8667 12.8V12.8"
          stroke="white"
          strokeWidth="1.33333"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    dates: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M5.33331 1.33331V3.99998" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.6667 1.33331V3.99998" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M3.33333 2.66669H12.6667C13.4026 2.66669 14 3.26413 14 4.00002V13.3334C14 14.0692 13.4026 14.6667 12.6667 14.6667H3.33333C2.59745 14.6667 2 14.0692 2 13.3334V4.00002C2 3.26413 2.59745 2.66669 3.33333 2.66669V2.66669"
          stroke="white"
          strokeWidth="1.33333"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M2 6.66669H14" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    confirmation: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M14 5.33333L8.66926 8.72671C8.30093 8.94048 7.84658 8.94048 7.47824 8.72671L2.14491 5.33333"
          stroke="white"
          strokeWidth="1.33333"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.33333 3.55554H12.6667C13.4026 3.55554 14 4.08667 14 4.74113V11.8521C14 12.5066 13.4026 13.0378 12.6667 13.0378H3.33333C2.59745 13.0378 2 12.5066 2 11.8521V4.74113C2 4.08667 2.59745 3.55554 3.33333 3.55554V3.55554"
          stroke="white"
          strokeWidth="1.33333"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  }[icon];

  return (
    <div
      className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-primary-900)]"
      style={{
        boxSizing: "border-box",
        background:
          "linear-gradient(134.11deg, rgba(253, 199, 37, 0.5) 35.01%, rgba(139, 109, 18, 0.5) 85.14%), #FDC725",
        boxShadow: "0px 18px 17px rgba(0, 0, 0, 0.1)",
        backdropFilter: "blur(14.883px)",
        borderRadius: "40px",
      }}
    >
      {iconSvg}
    </div>
  );
}

function DetailCard({ label, value, icon }: DetailItem) {
  return (
    <article className="flex items-start gap-3 rounded-[22px] bg-[rgba(236,243,244,0.6)] p-4 min-[600px]:block">
      <div className="shrink-0 min-[600px]:mb-3">
        <MiniIconBadge icon={icon} />
      </div>
      <div className="min-w-0">
        <p className="font-[var(--font-inter)] text-[11px] leading-[15.7px] font-normal uppercase tracking-[0.55px] text-[#57666B]">
          {label}
        </p>
        <p className="mt-1 font-[var(--font-inter)] text-[14px] leading-5 font-medium text-[#00242F]">
          {value}
        </p>
      </div>
    </article>
  );
}

function GhostAction({ label, icon }: { label: string; icon?: "save" | "share" }) {
  const iconSvg =
    icon === "save" ? (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M11.3333 2C12.0692 2 12.6667 2.59745 12.6667 3.33333V13.3333C12.6667 13.5709 12.5401 13.7905 12.3346 13.9098C12.129 14.029 11.8756 14.0298 11.6693 13.912L8.66131 12.1933C8.2515 11.9592 7.74846 11.9592 7.33865 12.1933L4.33065 13.912C4.12434 14.0298 3.87091 14.029 3.66541 13.9098C3.45991 13.7905 3.33339 13.5709 3.33331 13.3333V3.33333C3.33331 2.59745 3.93076 2 4.66665 2H11.3333"
          stroke="#00242F"
          strokeWidth="1.33333"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ) : icon === "share" ? (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M10 3.33337C10 4.4372 10.8962 5.33337 12 5.33337C13.1038 5.33337 14 4.4372 14 3.33337C14 2.22954 13.1038 1.33337 12 1.33337C10.8962 1.33337 10 2.22954 10 3.33337V3.33337" stroke="#00242F" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 8C2 9.10383 2.89617 10 4 10C5.10383 10 6 9.10383 6 8C6 6.89617 5.10383 6 4 6C2.89617 6 2 6.89617 2 8H2" stroke="#00242F" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 12.6666C10 13.7705 10.8962 14.6666 12 14.6666C13.1038 14.6666 14 13.7705 14 12.6666C14 11.5628 13.1038 10.6666 12 10.6666C10.8962 10.6666 10 11.5628 10 12.6666V12.6666" stroke="#00242F" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.72668 9.00671L10.28 11.66" stroke="#00242F" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.2734 4.33997L5.72668 6.9933" stroke="#00242F" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ) : null;

  return (
    <button
      type="button"
      className="inline-flex h-9 min-w-[103px] items-center justify-center gap-[14px] rounded-full px-4 font-[var(--font-inter)] text-[14px] font-medium text-[var(--color-primary-900)] shadow-[inset_1px_0_0_rgba(0,0,0,0.55),inset_-1px_0_0_rgba(0,0,0,0.55),0_14px_24px_-18px_rgba(0,0,0,0.35)]"
      style={{
        background: "linear-gradient(0deg, rgba(219,219,219,0.2), rgba(219,219,219,0.2)), #FFFFFF",
      }}
    >
      {iconSvg}
      {label}
    </button>
  );
}

function PrimaryAction({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="inline-flex h-10 items-center gap-3 rounded-full px-10 font-[var(--font-inter)] text-[14px] font-medium text-[var(--color-surface-000)] shadow-[0_18px_17px_rgba(0,0,0,0.1)]"
      style={{
        background:
          "linear-gradient(134.11deg, rgba(64, 118, 189, 0.5) 35.01%, rgba(30, 58, 95, 0.5) 85.14%), #1E3A5F",
        backdropFilter: "blur(14.883px)",
      }}
    >
      {label}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M3.33331 8H12.6666"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.66669 4L12.6667 8L8.66669 12"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default function ConfirmationMain() {
  return (
    <section className="w-full flex justify-center">
      <div className="w-full min-[700px]:w-[93%] lg:w-[54%] px-4 py-12 min-[700px]:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[768px] flex-col items-center gap-6">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-[rgba(38,158,95,0.15)]">
            <svg
              width="30"
              height="30"
              viewBox="0 0 30 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1.875 15C1.875 22.2487 7.75126 28.125 15 28.125C22.2487 28.125 28.125 22.2487 28.125 15C28.125 7.75126 22.2487 1.875 15 1.875C7.75126 1.875 1.875 7.75126 1.875 15Z"
                stroke="#269E5F"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M11.0625 15L13.6875 17.625L18.9375 12.375"
                stroke="#269E5F"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="text-center">
            <h1
              className="text-[32px] min-[600px]:text-[48px] font-normal leading-[1.2] text-[var(--color-primary-900)]"
              style={{
                fontFamily: "var(--font-fraunces), serif",
                fontVariationSettings: '"opsz" 48',
              }}
            >
              Your trip is confirmed
            </h1>
            <p className="mt-2 font-[var(--font-inter)] text-[14px] min-[700px]:text-[16px] font-normal leading-6 text-[rgba(0,0,0,0.5)]">
              We&apos;ve sent everything to your email. A printable summary and e-ticket are on the way.
            </p>
          </div>

          <section className="w-full overflow-hidden rounded-[26px] border border-[#EDEDED] bg-white">
            <div className="relative h-[220px] w-full overflow-hidden rounded-t-[20px] min-[700px]:h-[260px]">
              <Image
                src="/Lisbon.png"
                alt="Lisbon street view"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 42vw, (min-width: 700px) 93vw, 100vw"
                priority
              />
            </div>

            <div className="p-4 min-[700px]:p-6">
              <div className="flex items-start justify-between gap-4 p-4">
                <div>
                  <p className="font-[var(--font-inter)] text-[12px] leading-4 font-medium uppercase tracking-[2.4px] text-[#F6C330]">
                    Booking reference
                  </p>
                  <p
                    className="mt-1 text-[24px] leading-8 font-normal tracking-[-0.24px] text-[var(--color-primary-900)]"
                    style={{
                      fontFamily: "var(--font-fraunces), serif",
                      fontVariationSettings: '"opsz" 24',
                    }}
                  >
                    TR-LISBP
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-[var(--font-inter)] text-[12px] font-normal uppercase tracking-[0.08em] text-[var(--color-neutral-700)]">
                    Total paid
                  </p>
                  <p
                    className="mt-1 text-[24px] leading-8 font-normal tracking-[-0.24px] text-[var(--color-primary-900)]"
                    style={{
                      fontFamily: "var(--font-fraunces), serif",
                      fontVariationSettings: '"opsz" 24',
                    }}
                  >
                    €412
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 min-[700px]:grid-cols-3">
                {detailItems.map((item) => (
                  <DetailCard key={item.label} label={item.label} value={item.value} icon={item.icon} />
                ))}
              </div>
            </div>
          </section>

          <section className="w-full rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-5 shadow-[0_16px_60px_-32px_rgba(0,0,0,0.4)] min-[700px]:p-6">
            <h2 className="font-[var(--font-inter)] text-[18px] leading-6 font-medium tracking-[2.64px] text-[rgba(0,0,0,0.5)]">NEXT STEPS</h2>
            <div className="mt-4 grid gap-4 min-[700px]:grid-cols-3">
              {nextSteps.map((step) => (
                <div key={step.id} className="flex items-start gap-3 rounded-xl p-3">
                  <div className="mt-0.5 h-[35px] w-[35px] shrink-0 rounded-[8px] bg-[var(--color-blue-050)] font-[var(--font-inter)] text-[18px] leading-6 tracking-[2.64px] font-semibold text-[#005BB5] grid place-items-center">
                    {step.id}
                  </div>
                  <div>
                    <p className="font-[var(--font-inter)] text-[14px] leading-4 font-medium text-[#333333]">{step.title}</p>
                    <p className="mt-0.5 font-[var(--font-inter)] text-[13px] leading-4 font-normal text-[rgba(0,0,0,0.5)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="flex w-full flex-nowrap items-center justify-center gap-3 pt-1">
            <GhostAction label="Save trip" icon="save" />
            <GhostAction label="Share" icon="share" />
          </div>

          <div className="flex w-full flex-col items-center gap-3 pt-1 min-[700px]:flex-row min-[700px]:justify-center">
            <div className="order-2 min-[700px]:order-1">
              <GhostAction label="Back home" />
            </div>
            <div className="order-1 min-[700px]:order-2">
              <PrimaryAction label="Plan another trip" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}