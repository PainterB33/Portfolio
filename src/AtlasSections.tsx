import type { ReactNode } from "react";
import Owl from "./Owl";
import { contacts, type Copy } from "./content";

const symbols = [
  "m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14",
  "M2 4h16v12H2zM7 20h6m-3-4v4m6-9h6v10h-6z",
  "M4 5h16v5H4zm0 9h16v5H4zm3-6h.01M7 17h.01m9-9h2m-2 9h2",
  "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0",
  "M4 19 9 9l5 5 5-10M3 21h18M9 9V6m5 11v-3",
  "M6 18h12a4 4 0 0 0 0-8h-1a5 5 0 0 0-10-1 4.5 4.5 0 0 0-1 9Z",
  "m12 3 8 4v10l-8 4-8-4V7zm0 8 8-4m-8 4L4 7m8 4v10",
  "M3 3v18h18M7 17v-4m5 4V9m5 8V5",
  "M5 3h9l5 5v13H5zm9 0v5h5M8 12h8m-8 4h8",
  "M5 5h14v16H5zM9 3v4m6-4v4M5 10h14m-10 5 2 2 4-4",
];

function LegendMark({ index }: { index: number }) {
  return (
    <span className="grid size-9 shrink-0 place-items-center border border-rule/60 bg-canvas text-primary">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={symbols[index % symbols.length]} />
      </svg>
    </span>
  );
}

export function SectionHeading({ children, id }: { children: ReactNode; id: string }) {
  return (
    <div className="mb-5 flex items-center gap-4 sm:gap-7">
      <h2 id={id} className="font-display text-4xl leading-tight text-primary sm:text-5xl">
        {children}
      </h2>
      <span aria-hidden="true" className="h-1 flex-1 border-y border-rule/60" />
      <span aria-hidden="true" className="size-2 shrink-0 rotate-45 border border-rule" />
    </div>
  );
}

export function About({ t }: { t: Copy }) {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-title"
      className="scroll-mt-6 border-b border-rule/55 py-10 sm:py-14"
    >
      <SectionHeading id="about-title">{t.sections.about}</SectionHeading>
      <p className="mb-6 max-w-4xl border-l-2 border-rule pl-4 font-display text-2xl/relaxed text-primary sm:pl-6 sm:text-3xl/relaxed">
        {t.about[0]}
      </p>
      <div className="columns-1 gap-10 text-lg/relaxed [column-fill:balance] md:columns-2">
        {t.about.slice(1).map((text) => (
          <p key={text} className="mb-4 break-inside-avoid">
            {text}
          </p>
        ))}
      </div>
    </section>
  );
}

export function AtlasEnd({ t }: { t: Copy }) {
  return (
    <>
      <section id="otras-travesias" aria-labelledby="journeys-title" className="mb-14 scroll-mt-6">
        <SectionHeading id="journeys-title">{t.sections.journeys}</SectionHeading>
        <p className="mb-5 text-lg">{t.journeysIntro}</p>
        <div className="grid items-start gap-x-8 border border-rule/55 bg-paper px-4 py-2 sm:px-7 lg:grid-cols-2">
          {[t.journeys.slice(0, 8), t.journeys.slice(8)].map((column, group) => (
            <div key={group} className="divide-y divide-rule/35">
              {column.map(([name, description, stack], i) => (
                <details key={name} className="group">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 py-2 font-ui text-base font-bold text-primary [&::-webkit-details-marker]:hidden">
                    <span aria-hidden="true" className="font-normal text-accent">
                      {String(group * 8 + i + 1).padStart(2, "0")}
                    </span>
                    <span>{name}</span>
                    <span
                      aria-hidden="true"
                      className="min-w-2 flex-1 border-b border-dotted border-rule/70"
                    />
                    <span
                      aria-hidden="true"
                      className="grid size-6 shrink-0 place-items-center font-normal motion-safe:transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="pb-4 pl-7 text-lg">
                    {description}
                    {stack && <p className="mt-1 font-ui text-sm text-accent">{stack}</p>}
                  </div>
                </details>
              ))}
            </div>
          ))}
        </div>
      </section>
      <section id="habilidades" aria-labelledby="skills-title" className="mb-14 scroll-mt-6">
        <SectionHeading id="skills-title">{t.sections.skills}</SectionHeading>
        <div className="grid border border-rule/55 bg-paper md:grid-cols-2 md:divide-x md:divide-rule/55">
          <div className="p-5 sm:p-8">
            <h3 className="font-display text-3xl text-primary">{t.toolbox}</h3>
            <p className="mt-2 text-lg">{t.toolboxIntro}</p>
            <dl className="mt-5 divide-y divide-rule/30">
              {t.skills.map(([name, text], i) => (
                <div key={name} className="grid grid-cols-[auto_1fr] gap-x-3 py-3">
                  <div className="row-span-2">
                    <LegendMark index={i} />
                  </div>
                  <dt className="font-ui text-lg font-bold text-primary">{name}</dt>
                  <dd className="text-base/6">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="border-t border-rule/55 p-5 sm:p-8 md:border-t-0">
            <h3 className="font-display text-3xl text-primary">{t.work}</h3>
            <dl className="mt-5 divide-y divide-rule/30">
              {t.human.map(([name, text]) => (
                <div
                  key={name}
                  className="relative py-3 pl-5 before:absolute before:left-0 before:top-[22px] before:size-1.5 before:rotate-45 before:border before:border-rule"
                >
                  <dt className="font-ui text-lg font-bold text-primary">{name}</dt>
                  <dd className="text-base/6">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section id="bitacora" aria-labelledby="log-title" className="mb-14 scroll-mt-6">
        <SectionHeading id="log-title">{t.sections.log}</SectionHeading>
        <dl className="ml-2 border-l border-rule/65 pl-6">
          {t.log.map(([name, text]) => (
            <div
              key={name}
              className="relative pb-5 last:pb-0 before:absolute before:-left-[29px] before:top-3 before:size-2 before:rotate-45 before:border before:border-rule before:bg-canvas"
            >
              <dt className="font-display text-2xl text-primary">{name}</dt>
              <dd className="text-lg">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

export function ContactFooter({ t }: { t: Copy }) {
  return (
    <footer
      id="contacto"
      aria-labelledby="contact-title"
      className="border-t-4 border-double border-rule/65 bg-paper"
    >
      <div className="mx-auto flex max-w-[1352px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5 sm:px-8 lg:px-12">
        <div className="min-w-0">
          <h2
            id="contact-title"
            className="flex items-center gap-2 font-display text-xl text-primary"
          >
            <Owl className="size-8 shrink-0" />
            {t.contactTitle}
          </h2>
          <p className="mt-1 text-base">{t.contactIntro}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6">
          {contacts.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                target={href.startsWith("https:") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center break-all font-ui text-base font-bold text-accent underline decoration-rule underline-offset-4 hover:decoration-current"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
