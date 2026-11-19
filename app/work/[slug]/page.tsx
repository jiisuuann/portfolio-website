import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { work, getWork } from "@/content/work";
import { PortfolioDetail } from "@/components/portfolio-detail";
export const dynamicParams = false;
export function generateStaticParams() { return work.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = getWork((await params).slug);
  return item ? { title: item.title, description: item.description } : { title: "Work" };
}
export default async function WorkDetail({ params }: { params: Promise<{ slug: string }> }) {
  const item = getWork((await params).slug);
  if (!item) notFound();
  return <PortfolioDetail item={item} returnHref="/work" returnLabel="Work" />;
}
