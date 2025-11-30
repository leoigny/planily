import type { CreateNoteDto, Note, UpdateNoteDto } from '../types/note.js';

export interface NoteRepository {
  getAll(userId: string): Promise<Note[]>;
  getById(id: string): Promise<Note | null>;
  getShared(familyId: string): Promise<Note[]>;
  getByPerson(personId: string): Promise<Note[]>;
  create(dto: CreateNoteDto): Promise<Note>;
  update(id: string, dto: UpdateNoteDto): Promise<Note>;
  delete(id: string): Promise<void>;
  subscribe(userId: string, callback: (notes: Note[]) => void): () => void;
}
