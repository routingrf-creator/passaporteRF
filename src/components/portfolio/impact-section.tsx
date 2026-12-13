"use client";

import { usePortfolioPage } from "@/hooks/use-portfolio-page";
import {
  PortfolioDivider,
  PortfolioPageShell,
  PortfolioScriptLabel,
  PortfolioSerifHeading,
} from "./portfolio-page-shell";
import { Reveal } from "./reveal";

export function ImpactSection() {
  const { impact } = usePortfolioPage();

  return (
    <PortfolioPageShell id="impact" fullHeight={false}>
      <div className="mx-auto max-w-6xl py-6 text-center sm:py-10">
        <Reveal>
          <PortfolioSerifHeading
            as="h2"
            className="text-[clamp(2rem,4.5vw,3.35rem)] tracking-[0.14em] uppercase"
          >
            {impact.heading}
          </PortfolioSerifHeading>
          <PortfolioScriptLabel className="mt-2 block text-[clamp(1.75rem,3.5vw,2.75rem)]">
            {impact.script}
          </PortfolioScriptLabel>
          <p className="mx-auto mt-5 max-w-xl text-[15px] font-light text-[#8A7B58] sm:text-base">
            {impact.tagline}
          </p>
        </Reveal>

        <PortfolioDivider className="mt-10 sm:mt-12" />

        <Reveal delay={0.08}>
          <div className="grid grid-cols-4 gap-x-2 py-8 sm:gap-x-4 sm:py-12 lg:gap-8">
            {impact.stats.map((stat) => (
              <div key={stat.value + stat.label} className="min-w-0">
                <p className="font-[family-name:var(--font-portfolio-serif)] text-[clamp(1.15rem,2.6vw,2.85rem)] leading-none text-[#8A7B58]">
                  {stat.value}
                </p>
                <p className="mx-auto mt-2 max-w-[11rem] text-[10px] leading-snug text-[#8A7B58] sm:mt-3 sm:text-sm">
                  {stat.label}
                </p>
                {stat.detail ? (
                  <p className="mx-auto max-w-[11rem] text-[10px] leading-snug text-[#8A7B58] sm:text-sm">
                    {stat.detail}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </Reveal>

        <PortfolioDivider />
      </div>
    </PortfolioPageShell>
  );
}
