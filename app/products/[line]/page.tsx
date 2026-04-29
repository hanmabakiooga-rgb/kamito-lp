import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lineData, lineIds } from "../line-data";
import { ProductPage } from "../../components/product-page";

interface PageProps {
  params: Promise<{ line: string }>;
}

export async function generateStaticParams() {
  return lineIds.map((line) => ({ line }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { line: lineId } = await params;
  const line = lineData[lineId];
  if (!line) return {};

  return {
    title: `${line.name} — KAMITO 紙と、`,
    description: `${line.tagline} ${line.heroSub}。${line.price}（税抜）`,
  };
}

export default async function LineDetailPage({ params }: PageProps) {
  const { line: lineId } = await params;
  const line = lineData[lineId];
  if (!line) notFound();

  return <ProductPage line={line} />;
}
