"use client"
import { useState } from "react";
import { Header } from "@/components/Header";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleDetail } from "@/components/ArticleDetail";
import { NotesSection } from "@/components/NotesSection";
import { AuthModal } from "@/components/AuthModal";
import { ProfilePage } from "@/components/ProfilePage";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import mockArticles from "@/data/articles";



const mockNotes = [
  {
    id: "1",
    title: "Indian Constitution - Basic Structure Doctrine",
    content: `The Basic Structure Doctrine is a legal principle that the Indian Constitution has certain basic features that cannot be altered or destroyed through constitutional amendments by Parliament.

Key Points:
• Established in Kesavananda Bharati case (1973)
• Protects fundamental features of Constitution
• Includes: Democracy, Secularism, Federalism, Separation of Powers
• Limits Parliament's amending power under Article 368
• Judicial review is part of basic structure

Recent Developments:
• Applied in various landmark cases
• Protects individual rights from arbitrary amendments
• Ensures constitutional democracy`,
    category: "prelims",
    subject: "Polity",
    isUserGenerated: false,
    lastModified: "August 20, 2025"
  },
  {
    id: "2",
    title: "Economic Survey 2025 - Key Findings",
    content: `Analysis of India's economic performance and future outlook based on Economic Survey 2025.

Growth Projections:
• GDP growth: 7.5-8% for FY26
• Inflation target: 4% with tolerance band
• Current account deficit: Expected to remain under 2.5%
• Foreign exchange reserves: Robust at $600+ billion

Sectoral Performance:
• Services sector: Leading growth driver
• Manufacturing: Revival through PLI schemes
• Agriculture: Steady growth with focus on sustainability
• Digital economy: Rapid expansion

Challenges:
• Global economic uncertainty
• Climate change impact
• Employment generation
• Income inequality`,
    category: "mains",
    paper: "GS Paper 3",
    topic: "Economics",
    isUserGenerated: false,
    lastModified: "August 22, 2025"
  }
];

interface User {
  name: string;
  email: string;
  avatar?: string;
}

export default function App() {
  const [currentView, setCurrentView] = useState<"articles" | "article-detail" | "notes" | "profile">("articles");
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [user, setUser] = useState<User | null>({
    name: "John Doe",
    email: "john.doe@example.com"
  });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [articles, setArticles] = useState(mockArticles);
  const [notes, setNotes] = useState(mockNotes);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const handleLogin = () => {
    setShowAuthModal(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  const handleAuthSuccess = (userData: User) => {
    setIsAuthenticated(true);
    setUser(userData);
    setShowAuthModal(false);
  };

  const handleReadMore = (articleId: string) => {
    setSelectedArticle(articleId);
    setCurrentView("article-detail");
  };

  const handleNavigateToArticle = (articleId: string) => {
    setSelectedArticle(articleId);
    // Stay in article-detail view
  };

  const getCurrentArticleIndex = () => {
    return filteredArticles.findIndex(article => article.id === selectedArticle);
  };

  const getPreviousArticle = () => {
    const currentIndex = getCurrentArticleIndex();
    if (currentIndex > 0) {
      return filteredArticles[currentIndex - 1];
    }
    return null;
  };

  const getNextArticle = () => {
    const currentIndex = getCurrentArticleIndex();
    if (currentIndex < filteredArticles.length - 1) {
      return filteredArticles[currentIndex + 1];
    }
    return null;
  };

  const handlePreviousArticle = () => {
    const previousArticle = getPreviousArticle();
    if (previousArticle) {
      handleNavigateToArticle(previousArticle.id);
    }
  };

  const handleNextArticle = () => {
    const nextArticle = getNextArticle();
    if (nextArticle) {
      handleNavigateToArticle(nextArticle.id);
    }
  };

  const handleBookmark = (articleId: string) => {
    setArticles(articles.map(article =>
      article.id === articleId
        ? { ...article, isBookmarked: !article.isBookmarked }
        : article
    ));
  };

  const handleAddNote = (note: any) => {
    const newNote = {
      ...note,
      id: Date.now().toString(),
      lastModified: new Date().toLocaleDateString()
    };
    setNotes([...notes, newNote]);
  };

  const handleEditNote = (id: string, updatedNote: any) => {
    setNotes(notes.map(note =>
      note.id === id ? { ...note, ...updatedNote, lastModified: new Date().toLocaleDateString() } : note
    ));
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const handleProfileClick = () => {
    setCurrentView("profile");
  };

  const handleNavigate = (view: "articles" | "notes" | "profile") => {
    setCurrentView(view);
    if (view === "articles") {
      setSelectedArticle(null);
    }
  };

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || article.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const currentArticle = selectedArticle ? articles.find(a => a.id === selectedArticle) : null;
  const previousArticle = getPreviousArticle();
  const nextArticle = getNextArticle();

  return (
    <div className="min-h-screen bg-background">
      <Header
        isAuthenticated={isAuthenticated}
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onProfileClick={handleProfileClick}
        onNavigate={handleNavigate}
        currentView={currentView}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {currentView === "articles" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <h1 className="text-3xl font-medium">Daily Current Affairs</h1>
              <div className="flex gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="economics">Economics</SelectItem>
                    <SelectItem value="polity">Polity</SelectItem>
                    <SelectItem value="environment">Environment</SelectItem>
                    <SelectItem value="science">Science & Tech</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onReadMore={handleReadMore}
                  onBookmark={handleBookmark}
                />
              ))}
            </div>
          </div>
        )}

        {currentView === "article-detail" && currentArticle && (
          <ArticleDetail
            article={currentArticle}
            isAuthenticated={isAuthenticated}
            onBack={() => setCurrentView("articles")}
            onPrevious={handlePreviousArticle}
            onNext={handleNextArticle}
            hasPrevious={!!previousArticle}
            hasNext={!!nextArticle}
            previousTitle={previousArticle?.title}
            nextTitle={nextArticle?.title}
          />
        )}

        {currentView === "notes" && (
          <Tabs defaultValue="prelims" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="prelims">Prelims Notes</TabsTrigger>
              <TabsTrigger value="mains">Mains Notes</TabsTrigger>
            </TabsList>
            
            <TabsContent value="prelims" className="mt-6">
              <NotesSection
                type="prelims"
                notes={notes}
                isAuthenticated={isAuthenticated}
                onAddNote={handleAddNote}
                onEditNote={handleEditNote}
                onDeleteNote={handleDeleteNote}
              />
            </TabsContent>
            
            <TabsContent value="mains" className="mt-6">
              <NotesSection
                type="mains"
                notes={notes}
                isAuthenticated={isAuthenticated}
                onAddNote={handleAddNote}
                onEditNote={handleEditNote}
                onDeleteNote={handleDeleteNote}
              />
            </TabsContent>
          </Tabs>
        )}

        {currentView === "profile" && (
          <ProfilePage 
            user={user!}
            isAuthenticated={isAuthenticated}
          />
        )}
      </main>

      <nav className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white border border-border rounded-full px-6 py-3 shadow-lg md:hidden">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => handleNavigate("articles")}
            className={`text-sm ${currentView === "articles" || currentView === "article-detail" ? "text-primary font-medium" : "text-muted-foreground"}`}
          >
            Articles
          </button>
          <button 
            onClick={() => handleNavigate("notes")}
            className={`text-sm ${currentView === "notes" ? "text-primary font-medium" : "text-muted-foreground"}`}
          >
            Notes
          </button>
          {isAuthenticated && (
            <button 
              onClick={() => handleNavigate("profile")}
              className={`text-sm ${currentView === "profile" ? "text-primary font-medium" : "text-muted-foreground"}`}
            >
              Profile
            </button>
          )}
        </div>
      </nav>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}