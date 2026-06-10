"use client";

import { useEffect, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/layout/Navbar";
import { NoteGrid } from "@/components/notes/NoteGrid";
import { NoteModal } from "@/components/notes/NoteModal";
import { EmptyState } from "@/components/notes/EmptyState";
import { LoadingState } from "@/components/notes/LoadingState";
import { useNotes } from "@/hooks/useNotes";
import { useAuth } from "@/hooks/useAuth";
import { Note } from "@/types/note";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const {
    notes,
    allNotesCount,
    isLoading,
    searchQuery,
    setSearchQuery,
    createNote,
    updateNote,
    deleteNote,
  } = useNotes();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  useEffect(() => {
    fetch("http://localhost:3001/users").then((res) => res.json()).then((data)=>console.log(data));
  }, []);

  const openCreateModal = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const openEditModal = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingNote(null);
  };

  const handleSave = async (data: { title: string; description: string }) => {
    if (editingNote) {
      // TODO: Update note API — PUT /api/notes/:id
      await updateNote({ id: editingNote.id, ...data });
    } else {
      // TODO: Create note API — POST /api/notes
      await createNote(data);
    }
  };

  const handleDelete = (id: string) => {
    // TODO: Delete note API — DELETE /api/notes/:id
    deleteNote(id);
  };

  const isFiltered = searchQuery.trim().length > 0;
  const hasNotes = allNotesCount > 0;
  const hasResults = notes.length > 0;

  return (
    <div className="min-h-screen bg-muted/20">
      <Navbar user={user} onLogout={logout} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Notes</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {/* TODO: Fetch notes count from API */}
              {allNotesCount === 0
                ? "Start by adding your first note"
                : `${allNotesCount} note${allNotesCount === 1 ? "" : "s"}`}
            </p>
          </div>
          <Button
            onClick={openCreateModal}
            className="gap-2 self-start sm:self-auto shrink-0"
          >
            <Plus className="h-4 w-4" />
            Add Note
          </Button>
        </div>

        {/* Search — only shown when notes exist */}
        {hasNotes && (
          <div className="relative mb-6 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-9"
              aria-label="Search notes"
            />
            {isFiltered && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* Content area */}
        {isLoading ? (
          <LoadingState />
        ) : !hasNotes ? (
          <EmptyState onAddNote={openCreateModal} />
        ) : !hasResults ? (
          <EmptyState onAddNote={openCreateModal} isFiltered />
        ) : (
          <NoteGrid notes={notes} onEdit={openEditModal} onDelete={handleDelete} />
        )}
      </main>

      {/* Add / Edit Note Modal */}
      <NoteModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSave}
        editNote={editingNote}
      />
    </div>
  );
}
