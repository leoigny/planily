export type FamilyRole = 'admin' | 'member';

export interface Family {
  id: string;
  name: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserFamilyLink {
  userId: string;
  familyId: string;
  role: FamilyRole;
  joinedAt: string;
}

export interface InviteCode {
  id: string;
  familyId: string;
  code: string;
  createdBy: string;
  expiresAt: string;
  usedBy: string | null;
  usedAt: string | null;
  createdAt: string;
}

export interface CreateFamilyDto {
  name: string;
  createdBy: string;
}

export interface CreateInviteCodeDto {
  familyId: string;
  createdBy: string;
}

export interface JoinFamilyDto {
  code: string;
  userId: string;
}
