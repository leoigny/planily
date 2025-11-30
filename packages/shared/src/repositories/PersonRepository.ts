import type { CreatePersonDto, Person, UpdatePersonDto } from '../types/person.js';

export interface PersonRepository {
  getAll(familyId: string): Promise<Person[]>;
  getById(id: string): Promise<Person | null>;
  getUpcomingBirthdays(familyId: string, daysAhead: number): Promise<Person[]>;
  create(dto: CreatePersonDto): Promise<Person>;
  update(id: string, dto: UpdatePersonDto): Promise<Person>;
  delete(id: string): Promise<void>;
  subscribe(familyId: string, callback: (persons: Person[]) => void): () => void;
}
