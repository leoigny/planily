import type {
  CreateFamilyDto,
  CreateInviteCodeDto,
  Family,
  InviteCode,
  JoinFamilyDto,
  UserFamilyLink,
} from '../types/family.js';

export interface FamilyRepository {
  getById(id: string): Promise<Family | null>;
  getUserFamily(userId: string): Promise<Family | null>;
  create(dto: CreateFamilyDto): Promise<Family>;
  delete(id: string): Promise<void>;

  getMembers(familyId: string): Promise<UserFamilyLink[]>;
  leaveFamily(userId: string, familyId: string): Promise<void>;
  transferAdmin(familyId: string, newAdminId: string): Promise<void>;

  createInviteCode(dto: CreateInviteCodeDto): Promise<InviteCode>;
  getInviteCode(code: string): Promise<InviteCode | null>;
  joinFamily(dto: JoinFamilyDto): Promise<UserFamilyLink>;
}
