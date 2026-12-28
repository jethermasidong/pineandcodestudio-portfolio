import type { ReactNode, SVGProps } from "react";

export type MascotPose = "shipping" | "delivery" | "response" | "typed";

export interface MascotProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  pose: MascotPose;
  /** Accessible label. Pass "" if the mascot is purely decorative. */
  title?: string;
}

const INK = "#0A0A0A";
const WHITE = "#FFFFFF";
const SOFT = "#F7F8F8";
const GRAY = "#545454"; // logo gray
const LIGHT = "#E2E2E2"; // logo off-white

const KEYFRAMES = `
@keyframes mascot-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-5px) } }
@keyframes mascot-blink { 0%,92%,100% { transform: scaleY(1) } 95% { transform: scaleY(.1) } }
@keyframes mascot-rise { 0%,100% { transform: translateY(2px) } 50% { transform: translateY(-7px) } }
@keyframes mascot-wave { 0%,60%,100% { transform: rotate(0deg) } 70%,90% { transform: rotate(10deg) } 80% { transform: rotate(-6deg) } }
@keyframes mascot-pulse { 0%,100% { opacity: .35 } 50% { opacity: 1 } }
`;

// Full class strings so Tailwind can detect them at build time.
const PAUSE = "group-hover:[animation-play-state:paused]";
const FLOAT = `motion-safe:animate-[mascot-float_5s_ease-in-out_infinite] ${PAUSE}`;
const RISE = `motion-safe:animate-[mascot-rise_3.6s_ease-in-out_infinite] ${PAUSE}`;
const WAVE = `[transform-origin:164px_144px] motion-safe:animate-[mascot-wave_3.2s_ease-in-out_infinite] ${PAUSE}`;
const PULSE = `motion-safe:animate-[mascot-pulse_2s_ease-in-out_infinite] ${PAUSE}`;
const BLINK = `[transform-origin:120px_104px] motion-safe:animate-[mascot-blink_4.5s_ease-in-out_infinite] ${PAUSE}`;
const LIFT =
  "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:-translate-y-1.5";

const DEFAULT_TITLES: Record<MascotPose, string> = {
  shipping: "Pine mascot launching an app window",
  delivery: "Pine mascot holding a completed checklist beside a clock",
  response: "Pine mascot waving next to a chat bubble",
  typed: "Pine mascot typing on a laptop between code brackets",
};

/** An arm: ink line with a round white hand. */
function Arm({ d, hand }: { d: string; hand: [number, number] }) {
  return (
    <>
      <path d={d} fill="none" />
      <circle cx={hand[0]} cy={hand[1]} r={7} fill={WHITE} />
    </>
  );
}

/** The shared character. Identical in every pose. */
function Pine() {
  return (
    <g>
      {/* stubby legs and round feet */}
      <path d="M108 170v16M132 170v16" fill="none" />
      <ellipse cx={104} cy={190} rx={13} ry={7} fill={INK} />
      <ellipse cx={136} cy={190} rx={13} ry={7} fill={INK} />
      {/* fluffy scalloped tiers, bottom first so upper tiers overlap */}
      <path d="M92 112h56q14 24 27 43q11 19-11 17q-11 13-25 2q-9 11-19 1q-10 10-19-1q-14 11-25-2q-22 2-11-17q13-19 27-43Z" fill={GRAY} />
      <path d="M98 72h44q10 21 23 37q12 20-11 18q-10 13-22 2q-12 12-24 0q-12 11-22-2q-23 2-11-18q13-16 23-37Z" fill={GRAY} />
      <path d="M120 30q9 0 17 15q8 13 16 24q9 17-11 14q-10 11-22 2q-12 9-22-2q-20 3-11-14q8-11 16-24q8-15 17-15Z" fill={GRAY} />
      {/* soft fur flicks */}
      <path d="M107 58q4 5 9 2M128 52q3 4 7 3M82 156q4 5 9 2M150 156q4 5 9 1" fill="none" stroke={WHITE} strokeWidth={2.5} opacity={0.6} />
      {/* round glasses */}
      <circle cx={104} cy={103} r={14} fill={WHITE} />
      <circle cx={136} cy={103} r={14} fill={WHITE} />
      <path d="M118 101q2-3 4 0" fill="none" />
      {/* big glossy eyes that blink */}
      <g className={BLINK} stroke="none">
        <circle cx={105} cy={104} r={8} fill={INK} />
        <circle cx={135} cy={104} r={8} fill={INK} />
        <circle cx={108} cy={101} r={3} fill={WHITE} />
        <circle cx={138} cy={101} r={3} fill={WHITE} />
        <circle cx={102} cy={108} r={1.4} fill={WHITE} />
        <circle cx={132} cy={108} r={1.4} fill={WHITE} />
      </g>
      {/* cheeks and a tiny open smile */}
      <g fill={LIGHT} stroke="none" opacity={0.55}>
        <ellipse cx={90} cy={121} rx={7} ry={4} />
        <ellipse cx={150} cy={121} rx={7} ry={4} />
      </g>
      <path d="M113 121h14q-1 9-7 9t-7-9Z" fill={WHITE} strokeWidth={3} />
    </g>
  );
}

const LEFT_REST = <Arm d="M76 146q-20 6-22 26" hand={[54, 172]} />;

function renderPose(pose: MascotPose): ReactNode {
  switch (pose) {
    case "shipping":
      return (
        <>
          <g className={FLOAT}>
            <Pine />
            {LEFT_REST}
            <Arm d="M164 142q26-2 30-30" hand={[194, 110]} />
          </g>
          <g className={LIFT}>
            <g className={RISE}>
              <rect x={164} y={40} width={62} height={48} rx={8} fill={WHITE} />
              <path d="M164 54h62" fill="none" />
              <circle cx={173} cy={47} r={2} fill={INK} stroke="none" />
              <circle cx={181} cy={47} r={2} fill={INK} stroke="none" />
              <rect x={173} y={63} width={20} height={16} rx={3} fill={LIGHT} stroke="none" />
              <path d="M201 66h16M201 76h10" fill="none" stroke={GRAY} />
            </g>
          </g>
          <path className={PULSE} d="M208 98v18M220 96v10" fill="none" stroke={GRAY} />
        </>
      );

    case "delivery":
      return (
        <>
          <g className={FLOAT}>
            <Pine />
            {LEFT_REST}
            <path d="M164 144q-4 22 8 27" fill="none" />
            <g className={LIFT}>
              <rect x={170} y={116} width={50} height={64} rx={8} fill={WHITE} />
              <rect x={183} y={110} width={24} height={11} rx={4} fill={INK} />
              <path d="M178 136l4 4 7-8M178 156l4 4 7-8" fill="none" stroke={GRAY} />
              <path d="M196 137h15M196 157h15" fill="none" />
              <circle cx={172} cy={171} r={7} fill={WHITE} />
            </g>
          </g>
          <g className={RISE}>
            <circle cx={46} cy={62} r={22} fill={WHITE} />
            <path d="M46 50v12l9 6" fill="none" />
            <circle cx={64} cy={80} r={11} fill={LIGHT} />
            <path d="M59 80l4 4 6-7" fill="none" />
          </g>
        </>
      );

    case "response":
      return (
        <>
          <g className={FLOAT}>
            <Pine />
            {LEFT_REST}
            <g className={WAVE}>
              <Arm d="M164 144q30-6 32-42" hand={[196, 98]} />
            </g>
          </g>
          <g className={LIFT}>
            <g className={RISE}>
              <path
                d="M28 40h48a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12H62l4 14-20-14H28a12 12 0 0 1-12-12V52a12 12 0 0 1 12-12Z"
                fill={LIGHT}
              />
              <g fill={INK} stroke="none">
                <circle cx={36} cy={61} r={4} />
                <circle cx={52} cy={61} r={4} />
                <circle cx={68} cy={61} r={4} />
              </g>
            </g>
          </g>
          <path
            className={PULSE}
            d="M208 82q8 8 8 20M216 70q14 14 14 36"
            fill="none"
            stroke={GRAY}
          />
        </>
      );

    case "typed":
      return (
        <>
          <g className={FLOAT}>
            <Pine />
            <Arm d="M76 146q-14 24 4 30" hand={[80, 176]} />
            <Arm d="M164 146q14 24-4 30" hand={[160, 176]} />
            {/* laptop, seen from the back */}
            <rect x={82} y={146} width={76} height={46} rx={7} fill={SOFT} />
            <path d="M115 160l-9 9 9 9M125 160l9 9-9 9" fill="none" stroke={GRAY} />
            <rect x={70} y={192} width={100} height={9} rx={4.5} fill={INK} />
          </g>
          <g className={LIFT}>
            <g className={RISE} fill="none" stroke={GRAY} strokeWidth={6}>
              <path d="M46 66q-12 0-12 12v10q0 10-10 10 10 0 10 10v10q0 12 12 12" />
              <path d="M194 66q12 0 12 12v10q0 10 10 10-10 0-10 10v10q0 12-12 12" />
            </g>
          </g>
        </>
      );
  }
}

export default function Mascot({ pose, title, className = "", ...props }: MascotProps) {
  const label = title ?? DEFAULT_TITLES[pose];

  return (
    <svg
      viewBox="0 0 240 280"
      preserveAspectRatio="xMidYMid meet"
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={`block h-full w-full overflow-visible ${className}`}
      {...props}
    >
      <style>{KEYFRAMES}</style>
      {/* ground shadow */}
      <ellipse cx={120} cy={208} rx={58} ry={5} fill={INK} opacity={0.14} />
      {/* thin white halo keeps the ink lines readable on dark and photo backgrounds */}
      <g
        stroke={INK}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 0 1.5px #fff) drop-shadow(0 0 1px #fff)" }}
      >
        {renderPose(pose)}
      </g>
    </svg>
  );
}
