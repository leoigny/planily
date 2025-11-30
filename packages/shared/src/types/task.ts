export type TaskStatus = 'todo' | 'in_progress' | 'done';

export interface Task {
  id: string;
  userId: string;
  familyId: string | null;
  title: string;
  description: string;
  status: TaskStatus;
  isUrgent: boolean;
  isImportant: boolean;
  deadline: string | null;
  assignedTo: string | null;
  isShared: boolean;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskDto {
  userId: string;
  familyId?: string | null;
  title: string;
  description: string;
  status: TaskStatus;
  isUrgent: boolean;
  isImportant: boolean;
  deadline?: string | null;
  assignedTo?: string | null;
  isShared: boolean;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  status?: TaskStatus;
  isUrgent?: boolean;
  isImportant?: boolean;
  deadline?: string | null;
  assignedTo?: string | null;
  isShared?: boolean;
}

export type EisenhowerQuadrant = 'Q1' | 'Q2' | 'Q3' | 'Q4';

export interface EisenhowerMatrixResult {
  quadrant: EisenhowerQuadrant;
  label: string;
  color: string;
  sortOrder: number;
}
