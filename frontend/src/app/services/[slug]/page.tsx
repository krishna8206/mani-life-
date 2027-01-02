import React from "react";
import { notFound } from "next/navigation";
import { servicesData, ServiceDetail } from "@/data/services";
import ServiceDetailClient from "@/components/ServiceDetailClient";
import { API_BASE_URL } from "@/lib/config";

export const instant = false;

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const baseService = servicesData.find((s) => s.slug === slug);

  if (!baseService) {
    notFound();
  }

  let hydratedService: ServiceDetail = baseService;
  let isServerHydrated = false;

  try {
    const res = await fetch(`${API_BASE_URL}/api/home`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3500),
    });
    if (res.ok) {
      const data = await res.json();
      const list = data?.servicesSection?.items || [];
      if (Array.isArray(list)) {
        const match = list.find((s: any) => {
          const linkSlug = (s.link || "").split("/").filter(Boolean).pop();
          return linkSlug === slug || s.slug === slug;
        });
        if (match) {
          hydratedService = {
            ...baseService,
            title: match.title || baseService.title,
            tagline: match.tagline || baseService.tagline,
            shortDesc: match.desc || baseService.shortDesc,
            fullDesc: match.fullDesc || baseService.fullDesc,
            features:
              Array.isArray(match.features) && match.features.length > 0
                ? match.features
                : baseService.features,
            deliverables:
              Array.isArray(match.deliverables) && match.deliverables.length > 0
                ? match.deliverables
                : baseService.deliverables,
            suitableFor:
              Array.isArray(match.suitableFor) && match.suitableFor.length > 0
                ? match.suitableFor
                : baseService.suitableFor,
            timeline: match.timeline || baseService.timeline,
            moq: match.moq || baseService.moq,
            image: match.image || baseService.image,
          };
          isServerHydrated = true;
        }
      }
    }
  } catch {
    // Graceful fallback to static service data
  }

  return (
    <ServiceDetailClient
      initialService={hydratedService}
      isServerHydrated={isServerHydrated}
    />
  );
}
