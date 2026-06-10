"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Note } from "@/types/note";

interface NoteFormData {
  title: string;
  description: string;
}

interface NoteFormErrors {
  title?: string;
  description?: string;
}

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: NoteFormData) => Promise<void>;
  editNote?: Note | null;
}

function validateNoteForm(data: NoteFormData): NoteFormErrors {
  const errors: NoteFormErrors = {};
  if (!data.title.trim()) {
    errors.title = "Title is required";
  } else if (data.title.trim().length < 2) {
    errors.title = "Title must be at least 2 characters";
  } else if (data.title.length > 100) {
    errors.title = "Title cannot exceed 100 characters";
  }
  if (!data.description.trim()) {
    errors.description = "Description is required";
  } else if (data.description.trim().length < 5) {
    errors.description = "Description must be at least 5 characters";
  }
  return errors;
}

export function NoteModal({ isOpen, onClose, onSave, editNote }: NoteModalProps) {
  const [formData, setFormData] = useState<NoteFormData>({
    title: "",
    description: "",
  });
  const [errors, setErrors] = useState<NoteFormErrors>({});
  const [isSaving, setIsSaving] = useState(false);

  const isEditing = !!editNote;

  useEffect(() => {
    if (isOpen) {
      setFormData(
        editNote
          ? { title: editNote.title, description: editNote.description }
          : { title: "", description: "" }
      );
      setErrors({});
    }
  }, [isOpen, editNote]);

  const handleChange =
    (field: keyof NoteFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateNoteForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSaving(true);
    try {
      await onSave(formData);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Note" : "Create Note"}</DialogTitle>
        </DialogHeader>

        <form id="note-form" onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="note-title">
              Title <span className="text-destructive" aria-hidden>*</span>
            </Label>
            <Input
              id="note-title"
              placeholder="Give your note a title..."
              value={formData.title}
              onChange={handleChange("title")}
              disabled={isSaving}
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "title-err" : undefined}
              autoFocus
            />
            {errors.title && (
              <p id="title-err" className="text-xs text-destructive" role="alert">
                {errors.title}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="note-description">
              Description <span className="text-destructive" aria-hidden>*</span>
            </Label>
            <Textarea
              id="note-description"
              placeholder="Write your note here..."
              value={formData.description}
              onChange={handleChange("description")}
              disabled={isSaving}
              rows={6}
              className="resize-none"
              aria-invalid={!!errors.description}
              aria-describedby={errors.description ? "desc-err" : undefined}
            />
            {errors.description && (
              <p id="desc-err" className="text-xs text-destructive" role="alert">
                {errors.description}
              </p>
            )}
          </div>
        </form>

        <DialogFooter className="gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button type="submit" form="note-form" disabled={isSaving}>
            {isSaving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : isEditing ? (
              "Save Changes"
            ) : (
              "Create Note"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
