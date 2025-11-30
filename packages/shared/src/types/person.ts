export interface Person {
  id: string;
  familyId: string;
  name: string;
  birthday: string | null;
  reminderOffsetDays: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePersonDto {
  familyId: string;
  name: string;
  birthday?: string | null;
  reminderOffsetDays?: number;
}

export interface UpdatePersonDto {
  name?: string;
  birthday?: string | null;
  reminderOffsetDays?: number;
}
