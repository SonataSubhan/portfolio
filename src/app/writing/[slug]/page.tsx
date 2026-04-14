import WritingDetailClient from "@/components/WritingDetailClient";
import { ARTICLES } from "@/data/articles";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function WritingDetailPage(props: any) {
  const params = await props.params;
  const article = ARTICLES.find((a) => a.slug === params.slug);
  if (!article) notFound();
  return <WritingDetailClient article={article} />;
}
