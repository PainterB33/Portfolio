import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Owl from "./Owl";
import {
  content,
  cvUrl,
  destinations,
  links,
  tools,
  projectIds,
  projectImages,
  projectTools,
  projectLinks,
  type Copy,
  type Language,
} from "./content";
import { About, AtlasEnd, ContactFooter, SectionHeading } from "./AtlasSections";

const frame = "border border-rule/55";
const button =
  "inline-flex min-h-11 items-center justify-center gap-2 px-4 font-ui text-base font-bold transition-colors";

function Icon({
  name,
  className = "size-5",
}: {
  name: "down" | "external" | "pin" | "sun" | "moon" | "image" | "download";
  className?: string;
}) {
  const paths = {
    down: "M12 4v15m-6-6 6 6 6-6",
    external: "M6 18 18 6M8 6h10v10",
    pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
    sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19",
    moon: "M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z",
    image: "M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6m-6-10h.01",
    download: "M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}

function Compass({ t }: { t: Copy }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="w-full">
      <g fill="none" stroke="currentColor" strokeWidth=".65">
        <circle cx="50" cy="50" r="27" />
        <circle cx="50" cy="50" r="23" />
        <path d="M31 31l38 38m0-38L31 69" />
        <path d="m50 15 6 29 29 6-29 6-6 29-6-29-29-6 29-6Z" />
      </g>
      <path
        fill="currentColor"
        d="m50 15 6 29-6 6Zm35 35-29 6-6-6ZM50 85l-6-29 6-6ZM15 50l29-6 6 6Z"
      />
      <g fill="currentColor" textAnchor="middle" className="font-display text-[13px]">
        <text x="50" y="13">
          {t.north}
        </text>
        <text x="50" y="98">
          S
        </text>
        <text x="92" y="54">
          E
        </text>
        <text x="8" y="54">
          {t.west}
        </text>
      </g>
    </svg>
  );
}

const coast = [
  "M-20 36C27 43 36 13 78 18s70 16 86 42c10 18 40 8 53 29 8 13-22 19-27 35-6 19 13 30 2 49-12 20-41 9-52 36-7 18-12 33-33 34-30 1-45 23-58 49S14 308-20 329Z",
  "M410-29c-11 27-8 56 14 65 27 10 43-7 72-1 27 6 22 25 42 36s37-7 63-2c30 6 29 27 61 34l37-9V-29Z",
  "M678 185c-37-9-76-5-101 15-16 13-11 31-38 39-31 9-68 4-76 27-7 22 19 32 9 56-9 21-42 18-56 41-11 18-13 36-41 53l11 30h299Z",
  "M234 277c14-15 29-18 41-7 10 10 27 9 28 23 1 13-20 22-35 21-17-1-48-19-34-37Z",
  "M327 57c9-9 24-10 36-5 14 6 13 20 0 25-16 6-44-7-36-20Z",
  "M216 349c11-4 26 6 23 16-3 12-23 17-30 10-6-7-4-22 7-26Z",
];

function ChartDrawing({ current }: { current: number }) {
  const boatStops = [
    "translate(166px, 98px)",
    "translate(326px, 182px)",
    "translate(485px, 278px)",
  ];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 420"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full"
    >
      <defs>
        <pattern id="grid" width="40" height="35" patternUnits="userSpaceOnUse">
          <path
            d="M40 0H0V35"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity=".28"
            strokeWidth=".7"
          />
        </pattern>
        <pattern
          id="hatch"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(33)"
        >
          <path d="M0 0v5" stroke="var(--rule)" strokeOpacity=".61" strokeWidth="1.1" />
        </pattern>
        <pattern id="waves" width="44" height="34" patternUnits="userSpaceOnUse">
          <path
            d="M5 14q4-3 8 0t8 0m8 11q3-2 6 0"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity=".26"
            strokeWidth=".75"
          />
        </pattern>
        <clipPath id="land">
          <path d={coast.join(" ")} />
        </clipPath>
      </defs>
      <path d="M0 0h640v420H0z" fill="url(#grid)" />
      <path d="M0 0h640v420H0z" fill="url(#waves)" />
      <g fill="none" stroke="var(--rule)">
        {coast.map((d) => (
          <path key={d} d={d} strokeWidth="12" opacity=".17" />
        ))}
        {coast.map((d) => (
          <path key={d} d={d} strokeWidth="4" opacity=".35" />
        ))}
        {coast.map((d) => (
          <path
            key={d}
            d={d}
            fill="var(--land)"
            fillOpacity=".65"
            strokeOpacity=".8"
            strokeWidth="1.15"
          />
        ))}
      </g>
      <g clipPath="url(#land)">
        {coast.map((d) => (
          <path key={d} d={d} fill="none" stroke="url(#hatch)" strokeWidth="21" />
        ))}
        <path
          d="M-8 81c40 1 63-40 105-28s56 29 46 54 29 31 17 53-49 10-61 32-61 6-74 42M-8 97c40 1 67-39 103-28s48 25 39 44 24 33 12 41-44 9-56 25-53 8-70 36M-16 131c44 0 38-16 75-34s67-6 61 15 9 38-18 39-39 23-67 27m-49-28c43 0 44-22 76-32s40 1 35 13-32 10-56 27m613 68c-55-16-67 20-96 30s-78 6-66 25 25 41 2 54-42 25-47 46m205-136c-48-19-55 19-87 26s-70 4-59 24 15 41-2 51-34 18-42 40m204-114c-37-14-54 15-77 20s-63 4-53 19 13 42-7 57m109-51c-26-7-36 10-49 18-20 13-28 12-32 37"
          fill="none"
          stroke="var(--rule)"
          strokeOpacity=".63"
        />
      </g>
      <g opacity=".65" fill="none" stroke="var(--accent)" strokeWidth=".8">
        <path d="m97 146 8-12 8 12m-3 0 5-7 5 7m-66-61 8-12 8 12m-3 0 5-7 5 7m460 255 8-12 8 12m-3 0 5-7 5 7m45-63 8-12 8 12m-3 0 5-7 5 7" />
        <path d="M195 53h12m-6-6v12m-50 256h12m-6-6v12m237-175h12m-6-6v12m-69 204h12m-6-6v12m225-224h12m-6-6v12" />
      </g>
      <path
        d="M156 122C199 104 201 188 249 183S315 131 333 206 380 272 420 262 453 303 487 307"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
      <g
        style={{ transform: boatStops[current] }}
        className="hidden text-accent motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-in-out md:block"
      >
        <path
          d="M-13 5H13L8 11H-8ZM0-14v19m-2-17L-10 2h8zm4 3 6 11H4Z"
          fill="var(--paper)"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M-15 15q4-3 8 0t8 0 8 0 8 0" fill="none" stroke="currentColor" />
      </g>
    </svg>
  );
}

function ExpeditionMap({ t, selected }: { t: Copy; selected: number }) {
  const [preview, setPreview] = useState<number | null>(null);
  const current = preview ?? selected;
  const positions = [
    "md:left-[24.375%] md:top-[29.05%]",
    "md:left-[52.03%] md:top-[49.05%]",
    "md:left-[76.09%] md:top-[73.1%]",
  ];
  return (
    <figure
      className={`${frame} min-w-0 bg-paper p-2 shadow-[4px_4px_0_var(--canvas),5px_5px_0_var(--rule)] sm:p-2.5`}
    >
      <div className={frame}>
        <div className="flex items-center justify-between gap-2 border-b border-rule/55 px-3 py-2.5 sm:px-4">
          <figcaption className="font-display text-xl text-primary sm:text-2xl">{t.map}</figcaption>
          <span className="font-ui text-sm text-ink">01 — 03</span>
        </div>
        <div className="relative isolate overflow-hidden bg-canvas md:aspect-[640/410]">
          <div className="absolute inset-0 max-md:opacity-45">
            <ChartDrawing current={current} />
          </div>
          <div className="absolute right-3 top-3 w-16 text-accent md:right-5 md:top-4 md:w-[78px]">
            <Compass t={t} />
          </div>
          <ol className="relative ml-6 space-y-3 py-9 before:absolute before:bottom-13 before:left-[21px] before:top-13 before:border-l-2 before:border-dotted before:border-accent md:static md:m-0 md:space-y-0 md:p-0 md:before:hidden">
            {destinations.map((name, index) => {
              const inner = (
                <>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-paper bg-primary font-ui text-sm font-bold text-on-primary ring-1 ring-primary">{`0${index + 1}`}</span>
                  <span className="border border-rule/60 bg-paper px-2 py-1 font-display text-[15px] leading-none text-primary group-hover:border-primary group-hover:underline sm:text-base">
                    {name}
                  </span>
                </>
              );
              const control =
                "group flex min-h-11 w-max max-w-full cursor-pointer items-center gap-1.5 px-1.5 text-left";
              return (
                <li
                  key={name}
                  className={`relative md:absolute md:-translate-x-[22px] md:-translate-y-1/2 ${positions[index]} ${index === 2 ? "md:[&_.group]:flex-row-reverse md:[&_.group]:-translate-x-[calc(100%-44px)]" : ""}`}
                >
                  <a
                    href={`#${projectIds[index]}`}
                    className={control}
                    onPointerEnter={() => setPreview(index)}
                    onPointerLeave={() => setPreview(null)}
                    onFocus={() => setPreview(index)}
                    onBlur={() => setPreview(null)}
                  >
                    {inner}
                  </a>
                </li>
              );
            })}
          </ol>
          <div
            className="absolute bottom-3 left-4 hidden w-24 text-accent md:block"
            aria-hidden="true"
          >
            <div className="flex h-1.5 border border-current">
              <i className="w-1/4 bg-accent" />
              <i className="w-1/4" />
              <i className="w-1/4 bg-accent" />
              <i className="w-1/4" />
            </div>
            <div className="mt-1 flex justify-between font-ui text-xs">
              <span>0</span>
              <span>1</span>
              <span>2</span>
              <span>3</span>
            </div>
          </div>
        </div>
        <div className="flex min-h-10 items-center gap-2 border-t border-rule/55 px-3 py-2 font-ui text-sm sm:px-4">
          <span
            className="w-6 shrink-0 border-t-2 border-dotted border-accent"
            aria-hidden="true"
          />
          <span>{t.route}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 28 28"
            className="ml-auto size-7 text-primary motion-safe:transition-transform motion-safe:duration-500"
            style={{ transform: `rotate(${current * 60}deg)` }}
            fill="none"
            stroke="currentColor"
          >
            <circle cx="14" cy="14" r="9" />
            <circle cx="14" cy="14" r="6.5" />
            <circle cx="14" cy="14" r="2" />
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <path
                key={angle}
                transform={`rotate(${angle} 14 14)`}
                d="M14 2v10"
                strokeLinecap="round"
              />
            ))}
          </svg>
        </div>
      </div>
    </figure>
  );
}

function ProjectImage({ t, index = 0 }: { t: Copy; index?: number }) {
  const src = projectImages[index];
  const name = destinations[index];
  const [failed, setFailed] = useState(false);
  return (
    <figure className={`${frame} bg-canvas p-2`}>
      <div className="relative grid aspect-video place-items-center overflow-hidden border border-rule/50 md:max-h-60">
        {src && !failed ? (
          <img
            src={src}
            alt={`${name} — ${index === 0 ? t.trino.headline : t.extraProjects[index - 1][0]}`}
            className="absolute inset-0 size-full object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <>
            <svg
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 size-full text-rule/40"
              fill="none"
              stroke="currentColor"
              strokeWidth=".7"
            >
              <path d="M0 18h18V0m364 0v18h18M0 282h18v18m364 0v-18h18M0 0l120 90m160 120 120 90M400 0 280 90M0 300l120-90" />
              <rect x="18" y="18" width="364" height="264" strokeDasharray="2 4" />
            </svg>
            <div className="z-10 flex flex-col items-center gap-1 bg-canvas px-5 py-3 text-center">
              <Icon name="image" className="size-7 text-primary" />
              <span className="font-display text-3xl text-primary">{name}</span>
              <span className="font-ui text-sm">{t.trino.image}</span>
            </div>
          </>
        )}
      </div>
    </figure>
  );
}

function Stack({ t, items }: { t: Copy; items: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5">
      <strong className="mr-1 inline-flex items-center gap-1.5 font-ui text-base">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5 text-primary"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M3 8h18v12H3zM8 8V4h8v4M3 12h18m-11-1v3h4v-3" />
        </svg>
        {t.trino.stack}:
      </strong>
      {items.map((tool) => (
        <span key={tool} className="border border-rule/55 px-2 py-0.5 font-ui text-sm">
          {tool === "Stripe" ? `${tool} (${t.testMode})` : tool}
        </span>
      ))}
    </div>
  );
}

function ExtraPlate({ t, index }: { t: Copy; index: number }) {
  const [headline, description, challenge, metrics] = t.extraProjects[index - 1];
  return (
    <article
      aria-labelledby={`${projectIds[index]}-title`}
      className={`border border-rule/55 bg-paper p-4 sm:p-6 ${index === 1 ? "border-t-4" : "border-l-4"}`}
    >
      <div
        className={
          index === 1 ? "grid gap-5 md:grid-cols-[1fr_1.1fr] md:items-center lg:gap-8" : ""
        }
      >
        {index === 1 && (
          <div className="order-2 md:order-0">
            <ProjectImage t={t} index={index} />
          </div>
        )}
        <div>
          <p className="mb-3 inline-flex border-b border-rule/60 pb-1 font-ui text-sm font-bold text-accent">
            {t.folio} {index === 1 ? "II" : "III"}
          </p>
          <h3
            id={`${projectIds[index]}-title`}
            className="font-display text-4xl leading-none text-primary sm:text-5xl"
          >
            {destinations[index]}
          </h3>
          <p className="mt-2 font-display text-2xl leading-tight text-primary">{headline}</p>
          {index === 1 && (
            <>
              <p className="mt-2 text-base/relaxed">{description}</p>
              <p className="mt-2 text-base/relaxed">
                <strong>{t.trino.challenge}:</strong> {challenge}
              </p>
            </>
          )}
        </div>
      </div>
      <div
        className={
          index === 2
            ? "mt-4 grid gap-5 md:grid-cols-[1.25fr_1fr] md:items-center lg:gap-8"
            : "mt-4"
        }
      >
        {index === 2 && <ProjectImage t={t} index={index} />}
        <div>
          {index === 2 && (
            <>
              <p className="text-base/relaxed">{description}</p>
              <p className="mt-2 text-base/relaxed">
                <strong>{t.trino.challenge}:</strong> {challenge}
              </p>
            </>
          )}
          <dl
            className={`grid gap-3 border-y border-rule/55 py-3 ${index === 1 ? "sm:grid-cols-2" : "mt-3"}`}
          >
            {metrics.map(([value, label]) => (
              <div key={value} className="flex flex-col-reverse">
                <dt className="font-ui text-base">{label}</dt>
                <dd className="font-display text-3xl text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Stack t={t} items={projectTools[index - 1]} />
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {projectLinks[index - 1].map((href, i) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby={i === 0 ? `${projectIds[index]}-notice` : undefined}
            className={`${button} ${i === 0 ? "bg-primary text-on-primary hover:bg-accent" : "border border-primary text-primary hover:bg-canvas"}`}
          >
            {i === 0 ? t.visitSite : t.trino.code}
            <Icon name="external" className="size-4" />
          </a>
        ))}
        <p
          id={`${projectIds[index]}-notice`}
          className="basis-full font-ui text-sm font-bold sm:ml-2 sm:basis-auto"
        >
          {t.demoNotice}
        </p>
      </div>
    </article>
  );
}

const wrap = (index: number) => ((index % 3) + 3) % 3;

function ExpeditionCarousel({
  t,
  language,
  turn,
  onStep,
}: {
  t: Copy;
  language: Language;
  turn: number;
  onStep: (step: number) => void;
}) {
  const active = wrap(turn);
  const start = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const slide = useRef<HTMLDivElement>(null);
  const previousTurn = useRef(turn);
  useLayoutEffect(() => {
    if (previousTurn.current === turn) return;
    const sign = Math.sign(turn - previousTurn.current);
    previousTurn.current = turn;
    slide.current?.getAnimations().forEach((animation) => animation.cancel());
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    slide.current?.animate(
      [{ transform: `translateX(${sign * 100}%)` }, { transform: "translateX(0)" }],
      { duration: 370, easing: "cubic-bezier(.22,.68,.28,1)" },
    );
  }, [turn]);
  const labels =
    language === "es"
      ? ["Expedición anterior", "Siguiente expedición"]
      : ["Previous expedition", "Next expedition"];
  return (
    <section
      id="expediciones"
      aria-labelledby="expeditions-title"
      className="scroll-mt-6 pb-12 pt-7 sm:pt-8"
    >
      <SectionHeading id="expeditions-title">{t.expeditions}</SectionHeading>
      {projectIds.map((id) => (
        <span key={id} id={id} className="block scroll-mt-6" />
      ))}
      <div
        className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-x border-t border-rule/55 bg-paper px-2 py-2 sm:px-5"
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            onStep(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {[-1, 0, 1].map((step) => {
          const name = destinations[wrap(active + step)];
          if (step === 0)
            return (
              <div
                key={step}
                aria-live="polite"
                aria-atomic="true"
                className="min-w-0 bg-paper px-1 text-center"
              >
                <p className="font-ui text-sm font-bold text-accent">0{active + 1} / 03</p>
                <p className="font-display text-xl leading-tight text-primary sm:text-2xl">
                  {name}
                </p>
              </div>
            );
          return (
            <button
              key={step}
              type="button"
              aria-label={`${labels[step === -1 ? 0 : 1]}: ${name}`}
              aria-controls="expedition-plate"
              onClick={() => onStep(step)}
              className="group flex min-h-11 cursor-pointer items-center gap-2 font-ui text-base font-bold text-primary"
            >
              {step === 1 && <span className="hidden sm:inline">{name}</span>}
              <span className="grid size-11 shrink-0 place-items-center border border-primary group-hover:bg-primary group-hover:text-on-primary">
                <Icon
                  name="down"
                  className={`size-5 ${step === -1 ? "rotate-90" : "-rotate-90"}`}
                />
              </span>
              {step === -1 && <span className="hidden sm:inline">{name}</span>}
            </button>
          );
        })}
      </div>
      <div
        className="overflow-clip touch-pan-y"
        onPointerDown={(event) => {
          suppressClick.current = false;
          if (event.pointerType === "mouse") return;
          start.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
        onPointerUp={(event) => {
          if (!start.current) return;
          const dx = event.clientX - start.current.x;
          const dy = event.clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            suppressClick.current = true;
            onStep(dx < 0 ? 1 : -1);
          }
        }}
        onClickCapture={(event) => {
          if (!suppressClick.current) return;
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        <div id="expedition-plate" ref={slide}>
          {active === 0 ? (
            <article aria-labelledby="trino-title" className={`${frame} bg-paper p-2 sm:p-2.5`}>
              <div className={`${frame} p-4 sm:p-5`}>
                <div className="grid gap-5 md:grid-cols-[1.05fr_1fr] md:items-start lg:gap-8">
                  <div>
                    <p className="mb-3 inline-flex items-center gap-2 border-b border-rule/60 pb-1 font-ui text-sm font-bold text-accent">
                      {t.folio} I{" "}
                      <span aria-hidden="true" className="text-primary">
                        ·
                      </span>{" "}
                      {t.first}
                    </p>
                    <h3
                      id="trino-title"
                      className="font-display text-4xl leading-none text-primary sm:text-5xl"
                    >
                      {destinations[0]}
                    </h3>
                    <p className="mt-2 font-display text-2xl leading-tight text-primary">
                      {t.trino.headline}
                    </p>
                    <p className="mt-2 text-base/relaxed">{t.trino.description}</p>
                    <p className="mt-2 text-base/relaxed">
                      <strong>{t.trino.challenge}:</strong> {t.trino.challengeText}
                    </p>
                  </div>
                  <ProjectImage t={t} />
                </div>
                <dl className="mt-4 grid gap-y-3 border-y border-rule/55 py-3 sm:grid-cols-3 sm:divide-x sm:divide-rule/55">
                  {t.trino.metrics.map(([value, label]) => (
                    <div key={value} className="flex flex-col-reverse sm:px-5 sm:first:pl-0">
                      <dt className="font-ui text-base">{label}</dt>
                      <dd className="font-display text-3xl leading-tight text-primary">{value}</dd>
                    </div>
                  ))}
                </dl>
                <Stack t={t} items={tools} />
                <div className="mt-4 flex flex-wrap gap-2">
                  {links.map((href, index) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${button} ${index === 0 ? "bg-primary text-on-primary hover:bg-accent" : "border border-primary text-primary hover:bg-canvas"}`}
                    >
                      <span>{[t.visitSite, t.trino.code, t.trino.download][index]}</span>
                      <Icon name={index === 2 ? "download" : "external"} className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ) : (
            <ExtraPlate key={active} t={t} index={active} />
          )}
        </div>
      </div>
    </section>
  );
}

function initialPreference(key: "language" | "theme") {
  try {
    return localStorage.getItem(`atlas-${key}`);
  } catch {
    return null;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() =>
    initialPreference("language") === "en" ? "en" : "es",
  );
  const [dark, setDark] = useState(() => initialPreference("theme") === "dark");
  const hashProject = () => projectIds.indexOf(location.hash.slice(1));
  const [turn, setTurn] = useState(() => Math.max(0, hashProject()));
  const t = content[language];

  useEffect(() => {
    const sync = () => {
      const index = hashProject();
      if (index >= 0) setTurn((value) => value + ((index - wrap(value) + 4) % 3) - 1);
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function stepCarousel(step: number) {
    if (hashProject() >= 0) history.replaceState(history.state, "", "#expediciones");
    setTurn((value) => value + step);
  }

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.title = `${t.name} · ${t.atlas}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.pageDescription);
    try {
      localStorage.setItem("atlas-language", language);
      localStorage.setItem("atlas-theme", dark ? "dark" : "light");
    } catch {
      /* preferences still work in memory */
    }
  }, [language, dark, t]);

  return (
    <>
      <a
        href="#portada"
        className="sr-only z-20 bg-paper p-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        {t.skip}
      </a>
      <header className="sticky top-0 z-30 border-b border-rule/55 bg-paper">
        <div className="mx-auto flex max-w-[1352px] flex-wrap items-center justify-between gap-x-4 px-5 sm:px-8 lg:px-12">
          <a
            href="#portada"
            className="flex min-h-16 items-center gap-2.5 text-primary sm:min-h-[74px]"
          >
            <span
              className="grid size-10 place-items-center border border-rule p-[2px]"
              aria-hidden="true"
            >
              <span className="grid size-full place-items-center border border-rule/60 font-display text-lg leading-none">
                TA
              </span>
            </span>
            <span className="font-display text-lg sm:text-xl">{t.atlas}</span>
          </a>
          <nav className="order-3 flex min-h-11 w-full flex-wrap items-center gap-x-5 border-t border-rule/30 font-ui text-base font-bold text-primary md:order-2 md:w-auto md:border-0">
            <a
              href="#portada"
              className="inline-flex min-h-11 items-center underline decoration-rule underline-offset-8"
            >
              {t.home}
            </a>
            <a
              href="#sobre-mi"
              className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-8"
            >
              {t.sections[0]}
            </a>
            <a
              href="#expediciones"
              className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-8"
            >
              {t.expeditions}
            </a>
            <a
              href="#habilidades"
              className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-8"
            >
              {t.sections[2]}
            </a>
            <a
              href="#contacto"
              className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-8"
            >
              {t.sections[4]}
            </a>
          </nav>
          <div className="order-2 flex items-center gap-1 text-primary md:order-3">
            <div
              role="group"
              aria-label={t.language}
              className="flex items-center font-ui text-sm font-bold"
            >
              {(["es", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={language === code}
                  onClick={() => setLanguage(code)}
                  className={`min-h-11 min-w-11 cursor-pointer hover:bg-canvas ${language === code ? "underline decoration-rule decoration-2 underline-offset-4" : ""}`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={dark ? t.light : t.dark}
              onClick={() => setDark(!dark)}
              className="ml-1 grid size-11 cursor-pointer place-items-center border border-rule/65 hover:bg-canvas"
            >
              <Icon name={dark ? "sun" : "moon"} />
            </button>
          </div>
        </div>
      </header>
      <main id="portada" tabIndex={-1} className="mx-auto max-w-[1352px] px-5 sm:px-8 lg:px-12">
        <section
          aria-labelledby="name"
          className="grid items-center gap-8 border-b border-rule/55 py-8 sm:gap-10 sm:py-11 md:grid-cols-[.91fr_1.09fr] lg:gap-12 lg:py-13"
        >
          <div className={`${frame} bg-paper p-1.5`}>
            <div
              className={`${frame} relative flex flex-col items-center px-4 py-6 text-center sm:px-7 lg:px-6 lg:py-7`}
            >
              <div className="flex w-full max-w-[270px] items-center justify-center gap-3 text-rule sm:gap-4">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rotate-45 border border-current"
                />
                <span aria-hidden="true" className="h-px flex-1 bg-rule/65" />
                <Owl className="size-[88px] shrink-0 lg:size-[104px]" />
                <span aria-hidden="true" className="h-px flex-1 bg-rule/65" />
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rotate-45 border border-current"
                />
              </div>
              <h1
                id="name"
                className="mt-4 font-display text-[clamp(2.45rem,5vw,4.65rem)] leading-[.97] tracking-[-.045em] text-primary"
              >
                {t.name}
              </h1>
              <p className="mt-2 max-w-[390px] font-display text-[clamp(1.22rem,2vw,1.68rem)] leading-[1.16] text-accent">
                {t.role}
              </p>
              <p className="mt-4 max-w-[415px] text-lg/6">{t.intro}</p>
              <p className="mt-4 flex max-w-[400px] items-start justify-center gap-1.5 font-ui text-base leading-snug">
                <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  <strong>{t.location}</strong> {t.relocation}
                </span>
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href="#expediciones"
                  className={`${button} bg-primary text-on-primary hover:bg-accent`}
                >
                  {t.projects}
                  <Icon name="down" className="size-4" />
                </a>
                {cvUrl ? (
                  <a
                    href={cvUrl}
                    className={`${button} flex-col gap-0 border border-primary py-1 leading-none text-primary`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Icon name="download" className="size-4" />
                      {t.cv}
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className={`${button} flex-col gap-0 border border-rule/55 py-1 leading-none text-ink`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Icon name="download" className="size-4" />
                      {t.cv}
                    </span>
                    <span className="mt-0.5 text-xs font-normal leading-tight">{t.soon}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
          <ExpeditionMap t={t} selected={wrap(turn)} />
        </section>
        <About t={t} />
        <ExpeditionCarousel t={t} language={language} turn={turn} onStep={stepCarousel} />
        <AtlasEnd t={t} />
      </main>
      <ContactFooter t={t} />
    </>
  );
}
