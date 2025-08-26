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

// Mock data
const mockArticles = [
  {
    id: "1",
    title: "Union Budget 2025: Key Highlights and Economic Implications",
    excerpt: "The Finance Minister announced several key reforms in the Union Budget 2025, focusing on infrastructure development, digital economy, and social welfare schemes.",
    category: "Economics",
    source: "PIB",
    date: "August 25, 2025",
    image: "https://images.unsplash.com/photo-1612178991541-b48cc8e92a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29ub21pY3MlMjBmaW5hbmNlJTIwbW9uZXklMjBjaGFydHN8ZW58MXx8fHwxNzU2MTEyNTc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    prelimsSubjects: ["Economics", "Current Affairs"],
    mainsTopics: ["GS Paper 3 - Economics", "Budget Analysis"],
    commentCount: 15,
    isBookmarked: false,
    content: `The Union Budget 2025 has been presented with a focus on sustainable growth and inclusive development. Key highlights include:

1. Infrastructure Development: Allocation of ₹10 lakh crores for infrastructure projects
2. Digital Economy: Investment in digital infrastructure and technology
3. Social Welfare: Enhanced funding for healthcare and education
4. Tax Reforms: Simplified tax structure for individuals and businesses
5. Environmental Focus: Green energy initiatives and climate-friendly policies

The budget aims to achieve a GDP growth rate of 8% while maintaining fiscal discipline and reducing the fiscal deficit to 4.5% of GDP.`,
    prelimsNotes: `Key Points for Prelims:
• Budget presented by Finance Minister in Parliament
• GDP target: 8% growth rate
• Fiscal deficit target: 4.5% of GDP
• Major allocation: Infrastructure (₹10 lakh crores)
• Focus areas: Digital economy, green energy, social welfare`,
    mainsNotes: `Mains Analysis:
GS Paper 3 (Economics):
• Analyze the impact of budget allocations on economic growth
• Discuss the effectiveness of infrastructure spending in boosting economy
• Evaluate the balance between fiscal discipline and growth objectives

Essay Topics:
• "Infrastructure as the backbone of economic development"
• "Digital transformation and its economic implications"`,
    comments: [
      {
        id: "1",
        user: { name: "Priya Sharma" },
        content: "Excellent analysis! The infrastructure focus seems promising for long-term growth.",
        timestamp: "August 25, 2025"
      }
    ]
  },
  {
    id: "2",
    title: "India's New Parliament Building: A Symbol of Democratic Progress",
    excerpt: "The inauguration of the new Parliament building marks a significant milestone in India's democratic journey, featuring modern architecture and advanced technology.",
    category: "Polity",
    source: "The Hindu",
    date: "August 24, 2025",
    image: "https://images.unsplash.com/photo-1647326520048-21dc3f07a9f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYSUyMHBhcmxpYW1lbnQlMjBnb3Zlcm5tZW50JTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU2MTEyNTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    prelimsSubjects: ["Polity", "Current Affairs"],
    mainsTopics: ["GS Paper 2 - Governance", "Constitutional Matters"],
    commentCount: 8,
    isBookmarked: true,
    content: `The new Parliament building represents India's commitment to democratic values and modern governance. Key features include:

1. Architectural Excellence: Blend of traditional Indian architecture with modern design
2. Technology Integration: State-of-the-art audio-visual systems and digital infrastructure
3. Capacity Enhancement: Increased seating capacity to accommodate future expansion
4. Environmental Sustainability: Green building features and energy-efficient systems
5. Cultural Significance: Integration of Indian cultural elements and heritage

The building symbolizes India's growing stature as a global democracy and its commitment to transparent governance.`,
    prelimsNotes: `Prelims Points:
• Location: New Delhi, Central Vista area
• Architectural style: Traditional Indian with modern elements
• Capacity: Enhanced seating for Lok Sabha and Rajya Sabha
• Technology: Advanced digital systems
• Environmental features: Green building certification`,
    mainsNotes: `Mains Perspective:
GS Paper 2 (Polity & Governance):
• Discuss the significance of parliamentary architecture in democracy
• Analyze the role of technology in modern governance
• Evaluate the balance between heritage preservation and modernization

Topics for Essay:
• "Architecture as a reflection of democratic values"
• "Technology and transparency in governance"`,
    comments: [
      {
        id: "2",
        user: { name: "Rajesh Kumar" },
        content: "The architectural blend is truly remarkable. It represents India's rich heritage while embracing modernity.",
        timestamp: "August 24, 2025"
      }
    ]
  },
  {
    id: "3",
    title: "Climate Change and India's Green Energy Transition",
    excerpt: "India's ambitious renewable energy targets and the challenges in achieving carbon neutrality by 2070.",
    category: "Environment",
    source: "Down to Earth",
    date: "August 23, 2025",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudCUyMGdyZWVuJTIwZW5lcmd5JTIwc29sYXJ8ZW58MXx8fHwxNzU2MTEzMDk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    prelimsSubjects: ["Environment", "Current Affairs"],
    mainsTopics: ["GS Paper 3 - Environment", "Climate Change"],
    commentCount: 12,
    isBookmarked: false,
    content: `India's commitment to green energy transition represents a crucial step towards sustainable development and climate action. The country has set ambitious targets for renewable energy expansion.

Key initiatives include:
1. Solar Energy: Target of 500 GW renewable capacity by 2030
2. Wind Power: Significant expansion in offshore wind projects
3. Green Hydrogen: National mission for clean hydrogen production
4. Electric Mobility: Push for electric vehicles and charging infrastructure
5. Carbon Markets: Development of domestic carbon trading mechanisms

The transition faces challenges including financing, technology transfer, and grid stability while balancing economic growth with environmental protection.`,
    prelimsNotes: `Environment Prelims Notes:
• Paris Agreement commitments: Net-zero by 2070
• Renewable energy target: 500 GW by 2030
• National Solar Mission: Part of climate action
• Green Hydrogen Mission launched in 2023
• International Solar Alliance: India's leadership role`,
    mainsNotes: `GS Paper 3 Analysis:
• Evaluate India's renewable energy policy framework
• Discuss challenges in green energy transition
• Analyze role of technology in climate mitigation
• Examine economic implications of carbon neutrality
• Assess international cooperation in climate action`,
    comments: [
      {
        id: "3",
        user: { name: "Dr. Meera Patel" },
        content: "The green energy transition is critical for India's sustainable future. The policy framework needs faster implementation.",
        timestamp: "August 23, 2025"
      }
    ]
  },
  {
    id: "4",
    title: "Digital India: Transforming Governance and Citizen Services",
    excerpt: "The evolution of digital governance in India and its impact on service delivery and transparency.",
    category: "Science",
    source: "Economic Times",
    date: "August 22, 2025",
    image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZGlnaXRhbCUyMGluZGlhfGVufDF8fHx8MTc1NjExMzE0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    prelimsSubjects: ["Science & Tech", "Governance"],
    mainsTopics: ["GS Paper 2 - E-Governance", "Digital Innovation"],
    commentCount: 18,
    isBookmarked: true,
    content: `Digital India initiative has revolutionized governance and citizen services through technology adoption and digital infrastructure development.

Major achievements:
1. Aadhaar System: World's largest biometric identity program
2. UPI Payments: Digital payment revolution
3. DigiLocker: Secure document storage and sharing
4. e-Hospital: Digital healthcare services
5. Direct Benefit Transfers: Elimination of intermediaries

The program has enhanced transparency, reduced corruption, and improved service delivery while bridging the digital divide through various inclusion measures.`,
    prelimsNotes: `Digital India Prelims:
• Launched: 2015 by Government of India
• Three pillars: Digital Infrastructure, Digital Literacy, Digital Services
• Aadhaar: Unique identification for residents
• UPI: Unified Payments Interface success
• Jan Aushadhi: Digital pharmacy network`,
    mainsNotes: `GS Paper 2 - E-Governance:
• Analyze impact of Digital India on governance
• Evaluate digital divide and inclusion challenges
• Discuss cybersecurity and data protection issues
• Examine role of technology in transparent governance
• Assess public service delivery transformation`,
    comments: [
      {
        id: "4",
        user: { name: "Ankit Singh" },
        content: "Digital India has truly transformed how we access government services. The UPI system is revolutionary.",
        timestamp: "August 22, 2025"
      }
    ]
  }
];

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