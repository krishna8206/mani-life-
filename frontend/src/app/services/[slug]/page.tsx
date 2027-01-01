import React from "react";
import { notFound } from "next/navigation";
import { servicesData } from "@/data/services";
import ServiceDetailClient from "@/components/ServiceDetailClient";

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
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailClient initialService={service} />;
}
