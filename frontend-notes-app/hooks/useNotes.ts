"use client";

import { useState, useCallback, useMemo } from "react";
import { Note, CreateNotePayload, UpdateNotePayload } from "@/types/note";
import { mockNotes } from "@/data/mockNotes";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNotes = useMemo(
    () =>
      notes.filter(
        (note) =>
          note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          note.description.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [notes, searchQuery]
  );

  const createNote = useCallback(async (payload: CreateNotePayload) => {
    setIsLoading(true);
    try {
      // TODO: Call create note API — POST /api/notes
      await new Promise((resolve) => setTimeout(resolve, 400));
      const newNote: Note = {
        id: `note-${Date.now()}`,
        title: payload.title,
        description: payload.description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        userId: "user-mock-001",
      };
      setNotes((prev) => [newNote, ...prev]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateNote = useCallback(async (payload: UpdateNotePayload) => {
    setIsLoading(true);
    try {
      // TODO: Call update note API — PUT /api/notes/:id
      await new Promise((resolve) => setTimeout(resolve, 400));
      setNotes((prev) =>
        prev.map((note) =>
          note.id === payload.id
            ? {
                ...note,
                title: payload.title,
                description: payload.description,
                updatedAt: new Date().toISOString(),
              }
            : note
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteNote = useCallback(async (id: string) => {
    // TODO: Call delete note API — DELETE /api/notes/:id
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  return {
    notes: filteredNotes,
    allNotesCount: notes.length,
    isLoading,
    searchQuery,
    setSearchQuery,
    createNote,
    updateNote,
    deleteNote,
  };
}
