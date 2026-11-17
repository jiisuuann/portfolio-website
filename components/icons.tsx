import type { SVGProps } from "react";

export function ArrowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="13"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path d="m4 6 8 7 8-7" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function DisciplineIcon({ type }: { type: string }) {
  return (
    <svg
      className={`discipline-icon discipline-icon--${type}`}
      viewBox="0 0 100 80"
      fill="none"
      aria-hidden="true"
    >
      {type === "strategy" ? (
        <g stroke="currentColor" strokeWidth=".8">
          <circle cx="34" cy="40" r="24" />
          <circle cx="50" cy="40" r="24" />
          <circle cx="66" cy="40" r="24" />
          <path d="M10 40h80M50 9v62" strokeDasharray="2 3" />
          <circle cx="50" cy="40" r="3" fill="currentColor" />
        </g>
      ) : type === "product" ? (
        <g stroke="currentColor" strokeWidth=".8">
          <path d="m17 24 32-14 34 15v33L51 73 17 57V24Z" />
          <path d="m17 24 34 16 32-15M51 40v33M34 17l33 16v32M17 40l34 16 32-15" />
          <circle cx="51" cy="40" r="3" fill="currentColor" />
        </g>
      ) : (
        <g stroke="currentColor" strokeWidth=".8">
          <circle cx="50" cy="40" r="26" />
          <ellipse
            cx="50"
            cy="40"
            rx="12"
            ry="26"
            transform="rotate(45 50 40)"
          />
          <ellipse
            cx="50"
            cy="40"
            rx="12"
            ry="26"
            transform="rotate(-45 50 40)"
          />
          <path d="M16 40h68M50 6v68" strokeDasharray="2 3" />
          <circle cx="50" cy="40" r="3" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}
