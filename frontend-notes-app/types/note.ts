export interface Note {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export type CreateNotePayload = {
  title: string;
  description: string;
};

export type UpdateNotePayload = {
  id: string;
  title: string;
  description: string;
};
