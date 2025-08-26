import mockArticles from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";

export default function ArticlesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-medium mb-6">Daily Current Affairs</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockArticles.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            href={`/articles/${article.slug}`}
          />
        ))}
      </div>
    </div>
  );
}
