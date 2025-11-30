import type { CreateTaskDto, Task, UpdateTaskDto } from '../types/task.js';

export interface TaskRepository {
  getAll(userId: string): Promise<Task[]>;
  getById(id: string): Promise<Task | null>;
  getShared(familyId: string): Promise<Task[]>;
  getAssignedTo(userId: string): Promise<Task[]>;
  create(dto: CreateTaskDto): Promise<Task>;
  update(id: string, dto: UpdateTaskDto): Promise<Task>;
  delete(id: string): Promise<void>;
  archive(id: string): Promise<void>;
  subscribe(userId: string, callback: (tasks: Task[]) => void): () => void;
}
