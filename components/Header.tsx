import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "./ui/dropdown-menu";
import { BookOpen, LogIn, User, LogOut } from "lucide-react";

interface HeaderProps {
  isAuthenticated: boolean;
  user: { name: string; email: string; avatar?: string } | null;
  onLogin: () => void;
  onLogout: () => void;
  onProfileClick: () => void;
  onNavigate: (view: "articles" | "notes" | "profile") => void;
  currentView: "articles" | "notes" | "profile" | "article-detail";
}

export function Header({ 
  isAuthenticated, 
  user, 
  onLogin, 
  onLogout, 
  onProfileClick, 
  onNavigate, 
  currentView 
}: HeaderProps) {
  return (
    <header className="bg-white border-b border-border px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="size-8 text-primary" />
          <div>
            <h1 className="text-xl font-medium">UPSC Prep Hub</h1>
            <p className="text-sm text-muted-foreground">Daily Current Affairs & Notes</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onNavigate("articles")}
            className={`text-sm hover:text-primary transition-colors ${
              currentView === "articles" || currentView === "article-detail" ? "text-primary font-medium" : ""
            }`}
          >
            Articles
          </button>
          <button 
            onClick={() => onNavigate("notes")}
            className={`text-sm hover:text-primary transition-colors ${
              currentView === "notes" ? "text-primary font-medium" : ""
            }`}
          >
            Notes
          </button>
          {isAuthenticated && (
            <button 
              onClick={() => onNavigate("profile")}
              className={`text-sm hover:text-primary transition-colors ${
                currentView === "profile" ? "text-primary font-medium" : ""
              }`}
            >
              My Profile
            </button>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuItem className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onProfileClick}>
                  <User className="mr-2 h-4 w-4" />
                  <span>My Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={onLogin} variant="outline" size="sm">
              <LogIn className="mr-2 h-4 w-4" />
              Login with Google
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}