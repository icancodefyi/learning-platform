import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/ArticleDetail";
import mockArticles from "@/data/articles";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = mockArticles.find((a) => a.slug === slug);

  if (!article) return notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <ArticleDetail article={article} />
    </div>
  );
}
