"use client"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Calendar, MessageCircle, BookOpen, ArrowLeft, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface Article {
  id: string;
  slug: string;
  title: string;
  content: string;
  category: string;
  source: string;
  date: string;
  image?: string;
  prelimsSubjects: string[];
  mainsTopics: string[];
  prelimsNotes: string;
  mainsNotes: string;
  comments: Comment[];
}

interface Comment {
  id: string;
  user: { name: string; avatar?: string };
  content: string;
  timestamp: string;
}

interface ArticleDetailProps {
  article: Article;
  isAuthenticated?: boolean;
  onBack?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  hasPrevious?: boolean;
  hasNext?: boolean;
  previousTitle?: string;
  nextTitle?: string;
}

export function ArticleDetail({ 
  article, 
  isAuthenticated = false, 
  onBack, 
  onPrevious, 
  onNext, 
  hasPrevious = false, 
  hasNext = false,
  previousTitle,
  nextTitle
}: ArticleDetailProps) {
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState(article.comments);

  const handleSubmitComment = () => {
    if (!newComment.trim() || !isAuthenticated) return;
    
    const comment: Comment = {
      id: Date.now().toString(),
      user: { name: "Current User" },
      content: newComment,
      timestamp: new Date().toLocaleDateString()
    };
    
    setComments([...comments, comment]);
    setNewComment("");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {onBack && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Articles
            </Button>
            
            {hasPrevious && onPrevious && (
              <Button variant="outline" size="sm" onClick={onPrevious} title={`Previous: ${previousTitle}`}>
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Previous</span>
              </Button>
            )}
            
            {hasNext && onNext && (
              <Button variant="outline" size="sm" onClick={onNext} title={`Next: ${nextTitle}`}>
                <span className="hidden sm:inline mr-1">Next</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
          
          <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
        </div>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">{article.source}</Badge>
            <Badge variant="outline">{article.category}</Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground ml-auto">
              <Calendar className="size-4" />
              {article.date}
            </div>
          </div>
          <CardTitle className="text-2xl">{article.title}</CardTitle>
          
          {article.image && (
            <div className="relative h-64 overflow-hidden rounded-lg mt-4">
              <ImageWithFallback
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="prose max-w-none">
            <div className="whitespace-pre-wrap">{article.content}</div>
          </div>

          <Separator />

          <Tabs defaultValue="prelims" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="prelims">Prelims Notes</TabsTrigger>
              <TabsTrigger value="mains">Mains Notes</TabsTrigger>
            </TabsList>
            
            <TabsContent value="prelims" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Prelims Subject Classification</CardTitle>
                  <div className="flex flex-wrap gap-2">
                    {article.prelimsSubjects.map((subject) => (
                      <Badge key={subject} variant="outline">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="whitespace-pre-wrap text-sm">
                    {article.prelimsNotes}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="mains" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Mains Topic Classification</CardTitle>
                  <div className="flex flex-wrap gap-2">
                    {article.mainsTopics.map((topic) => (
                      <Badge key={topic} variant="outline">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="whitespace-pre-wrap text-sm">
                    {article.mainsNotes}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Separator />

          <div>
            <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
              <MessageCircle className="size-5" />
              Discussion ({comments.length})
            </h3>

            {isAuthenticated ? (
              <div className="space-y-4 mb-6">
                <Textarea
                  placeholder="Share your thoughts and insights..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="min-h-[100px]"
                />
                <Button onClick={handleSubmitComment} disabled={!newComment.trim()}>
                  Post Comment
                </Button>
              </div>
            ) : (
              <div className="bg-muted p-4 rounded-lg mb-6 text-center">
                <p className="text-muted-foreground">Please login to join the discussion</p>
              </div>
            )}

            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={comment.user.avatar} />
                    <AvatarFallback>{comment.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{comment.user.name}</span>
                      <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                    </div>
                    <p className="text-sm">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}