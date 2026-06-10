"use client";

import { Pencil, Trash2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Note } from "@/types/note";
import { timeAgo } from "@/utils/validation";

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  return (
    <Card className="group flex flex-col h-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 border-border/70">
      <CardHeader className="pb-2 space-y-1">
        <h3 className="font-semibold text-base leading-snug line-clamp-2">
          {note.title}
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="h-3 w-3 shrink-0" />
          <span>Updated {timeAgo(note.updatedAt)}</span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pb-3">
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
          {note.description}
        </p>
      </CardContent>

      <CardFooter className="pt-2 gap-2 border-t border-border/50">
        <Button
          variant="ghost"
          size="sm"
          className="flex-1 gap-1.5 h-8 text-xs hover:bg-accent"
          onClick={() => onEdit(note)}
          aria-label={`Edit note: ${note.title}`}
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="flex-1 gap-1.5 h-8 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={() => onDelete(note.id)}
          aria-label={`Delete note: ${note.title}`}
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
