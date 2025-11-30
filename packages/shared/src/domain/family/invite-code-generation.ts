import { LIMITS } from '../../constants/limits.js';

const ALPHANUMERIC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export function generateInviteCode(): string {
  let code = '';

  for (let i = 0; i < LIMITS.INVITE_CODE_LENGTH; i++) {
    const randomIndex = Math.floor(Math.random() * ALPHANUMERIC.length);
    code += ALPHANUMERIC[randomIndex];
  }

  return code;
}

export function calculateExpiry(): string {
  const now = new Date();
  const expiry = new Date(now.getTime() + LIMITS.INVITE_CODE_EXPIRY_HOURS * 60 * 60 * 1000);
  return expiry.toISOString();
}
