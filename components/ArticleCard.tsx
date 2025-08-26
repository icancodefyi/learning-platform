"use client"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, MessageCircle, BookOpen } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import Link from "next/link";

interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  source: string;
  date: string;
  image?: string;
  prelimsSubjects: string[];
  mainsTopics: string[];
  commentCount: number;
  isBookmarked: boolean;
}

interface ArticleCardProps {
  article: Article;
  href?: string;
  onReadMore?: (articleId: string) => void;
  onBookmark?: (articleId: string) => void;
}

export function ArticleCard({ article, href, onReadMore, onBookmark }: ArticleCardProps) {
  return (
    <Card className="h-full flex flex-col">
      {article.image && (
        <div className="relative h-48 overflow-hidden rounded-t-lg">
          <ImageWithFallback
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <CardHeader className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{article.source}</Badge>
          <Badge variant="outline">{article.category}</Badge>
        </div>
        <CardTitle className="line-clamp-2">{article.title}</CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="size-3" />
          {article.date}
        </div>

        {article.prelimsSubjects.length > 0 && (
          <div>
            <p className="text-xs font-medium mb-1">Prelims Subjects:</p>
            <div className="flex flex-wrap gap-1">
              {article.prelimsSubjects.map((subject) => (
                <Badge key={subject} variant="outline" className="text-xs">
                  {subject}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {article.mainsTopics.length > 0 && (
          <div>
            <p className="text-xs font-medium mb-1">Mains Topics:</p>
            <div className="flex flex-wrap gap-1">
              {article.mainsTopics.map((topic) => (
                <Badge key={topic} variant="outline" className="text-xs">
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MessageCircle className="size-4" />
            {article.commentCount}
          </div>
          {onBookmark && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onBookmark(article.id)}
              className={article.isBookmarked ? "text-primary" : ""}
            >
              <BookOpen className="size-4" />
            </Button>
          )}
        </div>
        {href ? (
          <Button asChild size="sm">
            <Link href={href}>Read More</Link>
          </Button>
        ) : (
          <Button onClick={() => onReadMore?.(article.id)} size="sm">
            Read More
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}