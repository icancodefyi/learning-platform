import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Plus, Edit, Trash2, BookOpen } from "lucide-react";
import { useState } from "react";

interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  subject?: string; // For Prelims
  paper?: string; // For Mains
  topic?: string; // For Mains
  isUserGenerated: boolean;
  lastModified: string;
}

interface NotesSectionProps {
  type: "prelims" | "mains";
  notes: Note[];
  isAuthenticated: boolean;
  onAddNote: (note: Omit<Note, "id" | "lastModified">) => void;
  onEditNote: (id: string, note: Partial<Note>) => void;
  onDeleteNote: (id: string) => void;
}

const PRELIMS_SUBJECTS = [
  "History", "Geography", "Polity", "Economics", "Environment", 
  "Science & Technology", "Current Affairs", "Art & Culture"
];

const MAINS_PAPERS = [
  "GS Paper 1", "GS Paper 2", "GS Paper 3", "GS Paper 4", 
  "Essay", "Optional Subject"
];

export function NotesSection({ 
  type, 
  notes, 
  isAuthenticated, 
  onAddNote, 
  onEditNote, 
  onDeleteNote 
}: NotesSectionProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newNote, setNewNote] = useState({
    title: "",
    content: "",
    category: "",
    subject: "",
    paper: "",
    topic: ""
  });

  const handleSubmit = () => {
    if (!newNote.title.trim() || !newNote.content.trim()) return;
    
    onAddNote({
      title: newNote.title,
      content: newNote.content,
      category: type,
      subject: type === "prelims" ? newNote.subject : undefined,
      paper: type === "mains" ? newNote.paper : undefined,
      topic: type === "mains" ? newNote.topic : undefined,
      isUserGenerated: true
    });
    
    setNewNote({ title: "", content: "", category: "", subject: "", paper: "", topic: "" });
    setIsAdding(false);
  };

  const filteredNotes = notes.filter(note => note.category === type);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-medium capitalize">{type} Notes</h2>
        {isAuthenticated && (
          <Button onClick={() => setIsAdding(true)} disabled={isAdding}>
            <Plus className="mr-2 h-4 w-4" />
            Add Note
          </Button>
        )}
      </div>

      {isAdding && (
        <Card>
          <CardHeader>
            <CardTitle>Add New {type === "prelims" ? "Prelims" : "Mains"} Note</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Note title..."
              value={newNote.title}
              onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
            />
            
            {type === "prelims" ? (
              <Select value={newNote.subject} onValueChange={(value) => setNewNote({ ...newNote, subject: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  {PRELIMS_SUBJECTS.map((subject) => (
                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <Select value={newNote.paper} onValueChange={(value) => setNewNote({ ...newNote, paper: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select paper" />
                  </SelectTrigger>
                  <SelectContent>
                    {MAINS_PAPERS.map((paper) => (
                      <SelectItem key={paper} value={paper}>{paper}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Topic (e.g., Governance, International Relations)"
                  value={newNote.topic}
                  onChange={(e) => setNewNote({ ...newNote, topic: e.target.value })}
                />
              </div>
            )}
            
            <Textarea
              placeholder="Write your notes here..."
              value={newNote.content}
              onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
              className="min-h-[200px]"
            />
            
            <div className="flex gap-2">
              <Button onClick={handleSubmit}>Save Note</Button>
              <Button variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {filteredNotes.map((note) => (
          <Card key={note.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg">{note.title}</CardTitle>
                  <div className="flex flex-wrap gap-2">
                    {note.subject && <Badge variant="outline">{note.subject}</Badge>}
                    {note.paper && <Badge variant="outline">{note.paper}</Badge>}
                    {note.topic && <Badge variant="secondary">{note.topic}</Badge>}
                    {note.isUserGenerated && <Badge variant="default">Your Note</Badge>}
                  </div>
                </div>
                
                {note.isUserGenerated && isAuthenticated && (
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingId(note.id)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteNote(note.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-wrap text-sm">
                {note.content}
              </div>
              <div className="mt-4 text-xs text-muted-foreground">
                Last modified: {note.lastModified}
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredNotes.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                No {type} notes available yet.
                {isAuthenticated ? " Add your first note above!" : " Please login to create notes."}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}