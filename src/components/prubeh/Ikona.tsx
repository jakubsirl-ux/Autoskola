import type { IkonaKroku } from "@/data/site";

/** Jednoduché čárové ikony kroků (24×24, barva podle currentColor) */
export function Ikona({ typ, className = "h-7 w-7" }: { typ: IkonaKroku; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (typ) {
    case "prihlaska":
      return (
        <svg {...common}>
          <path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z" />
          <path d="M14 3v5h5M8.5 12h7M8.5 15.5h4" />
          <path d="m14.5 18.5 5-5 1.5 1.5-5 5H14.5z" />
        </svg>
      );
    case "teorie":
      return (
        <svg {...common}>
          <rect x="7" y="3" width="14" height="10" rx="1" />
          <path d="M10 7h8M10 9.5h5" />
          <circle cx="4.5" cy="7" r="1.8" />
          <path d="M2.5 13v-2.2a2 2 0 0 1 4 0V13M6.5 11h2" />
          <circle cx="7" cy="17" r="1.3" />
          <circle cx="12" cy="17" r="1.3" />
          <circle cx="17" cy="17" r="1.3" />
          <path d="M5 21a2 2 0 0 1 4 0M10 21a2 2 0 0 1 4 0M15 21a2 2 0 0 1 4 0" />
        </svg>
      );
    case "jizdy":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M3.5 10.5C6 9.5 9 9.3 12 9.3s6 .2 8.5 1.2M9.6 13.2 6 19.3M14.4 13.2 18 19.3" />
        </svg>
      );
    case "nanecisto":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="11" height="16" rx="1.5" />
          <path d="M6 3h5v2.5H6z" />
          <path d="m5.5 10 1 1 2-2M10 10h2M5.5 14.5l1 1 2-2" />
          <circle cx="16.5" cy="16" r="4.5" />
          <path d="M16.5 13.8V16l1.5 1M15.5 10.5h2" />
        </svg>
      );
    case "ridicak":
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <circle cx="8" cy="10.5" r="2" />
          <path d="M5 16a3 3 0 0 1 6 0M14 9.5h4.5M14 12.5h4.5M14 15.5h3" />
        </svg>
      );
  }
}
