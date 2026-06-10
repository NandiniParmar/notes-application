import { FileText, Plus, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onAddNote: () => void;
  isFiltered?: boolean;
}

export function EmptyState({ onAddNote, isFiltered = false }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
        {isFiltered ? (
          <SearchX className="h-8 w-8 text-muted-foreground" />
        ) : (
          <FileText className="h-8 w-8 text-muted-foreground" />
        )}
      </div>
      <h3 className="text-lg font-semibold mb-1.5">
        {isFiltered ? "No notes found" : "No notes yet"}
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-6 leading-relaxed">
        {isFiltered
          ? "Try a different search term or clear the search to see all your notes."
          : "Start capturing your ideas, tasks, and thoughts. Your notes will appear here."}
      </p>
      {!isFiltered && (
        <Button onClick={onAddNote} className="gap-2">
          <Plus className="h-4 w-4" />
          Create your first note
        </Button>
      )}
    </div>
  );
}
