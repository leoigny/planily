export interface Note {
  id: string;
  userId: string;
  familyId: string | null;
  personId: string | null;
  content: string;
  isShared: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateNoteDto {
  userId: string;
  familyId?: string | null;
  personId?: string | null;
  content: string;
  isShared: boolean;
}

export interface UpdateNoteDto {
  content?: string;
  personId?: string | null;
  isShared?: boolean;
}
