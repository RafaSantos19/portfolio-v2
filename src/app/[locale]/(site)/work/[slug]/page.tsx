import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectDetail, getProjectSlugs } from "@/content/projects/details";
import { ProjectDetail } from "@/features/projects/components/detail/project-detail";
import { isLocale } from "@/i18n/config";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const detail = getProjectDetail(locale, slug);
  if (!detail) notFound();
  return { title: detail.project.title, description: detail.project.description };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const detail = getProjectDetail(locale, slug);
  if (!detail) notFound();
  return <ProjectDetail detail={detail} locale={locale} />;
}
