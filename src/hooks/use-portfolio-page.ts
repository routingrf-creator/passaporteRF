"use client";

import { useMemo } from "react";
import { useLanguage } from "@/contexts/language-context";
import { getT } from "@/lib/translations";
import {
  contactContent,
  lifestylePortfolio,
  photosPortfolio,
  portfolioAssets,
  travelPortfolio,
} from "@/content/portfolio";

export function usePortfolioPage() {
  const { locale } = useLanguage();
  const p = getT(locale).portfolio;

  return useMemo(
    () => ({
      locale,
      meta: p.meta,
      cover: {
        brand: "PASSAPORTERF" as const,
        year: "2027" as const,
        ...p.cover,
      },
      whoWeAre: p.whoWeAre,
      whyPartner: p.whyPartner,
      services: p.services,
      sections: p.sections,
      investment: p.investment,
      impact: p.impact,
      process: p.process,
      contact: {
        ...p.contact,
        email: contactContent.email,
        href: contactContent.href,
        social: contactContent.social,
      },
      portfolioVideo: p.portfolioVideo,
      mediaKitDownload: p.mediaKitDownload,
      assets: portfolioAssets,
      lifestylePortfolio: lifestylePortfolio.map((item, index) => {
        const localized = p.lifestyleItems[index];
        const fromLabel =
          p.categoryLabels?.[
            item.category as keyof typeof p.categoryLabels
          ];
        return {
          ...item,
          ...localized,
          category:
            fromLabel ??
            ("category" in localized ? localized.category : undefined) ??
            item.category,
        };
      }),
      travelPortfolio: travelPortfolio.map((item, index) => {
        const localized = p.travelItems[index];
        const fromLabel =
          p.categoryLabels?.[
            item.category as keyof typeof p.categoryLabels
          ];
        return {
          ...item,
          ...localized,
          category:
            fromLabel ??
            ("category" in localized ? localized.category : undefined) ??
            item.category,
        };
      }),
      photosPortfolio: photosPortfolio.map((item, index) => ({
        ...item,
        ...p.photosItems[index],
      })),
    }),
    [locale, p]
  );
}
