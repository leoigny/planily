export enum ErrorCode {
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  TASK_NOT_FOUND = 'TASK_NOT_FOUND',
  NOTE_NOT_FOUND = 'NOTE_NOT_FOUND',
  FAMILY_NOT_FOUND = 'FAMILY_NOT_FOUND',
  PERSON_NOT_FOUND = 'PERSON_NOT_FOUND',
  SHOPPING_LIST_NOT_FOUND = 'SHOPPING_LIST_NOT_FOUND',
  INVALID_INPUT = 'INVALID_INPUT',
  NOTE_TOO_LONG = 'NOTE_TOO_LONG',
  INVITE_CODE_INVALID = 'INVITE_CODE_INVALID',
  INVITE_CODE_EXPIRED = 'INVITE_CODE_EXPIRED',
  INVITE_CODE_USED = 'INVITE_CODE_USED',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  OFFLINE = 'OFFLINE',
  SYNC_FAILED = 'SYNC_FAILED',
  NETWORK_ERROR = 'NETWORK_ERROR',
  DATABASE_ERROR = 'DATABASE_ERROR',
}

export class ApplicationError extends Error {
  constructor(
    public code: ErrorCode,
    message: string,
    public context?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'ApplicationError';
  }

  toJSON() {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      context: this.context,
    };
  }
}

export type Result<T, E = ApplicationError> = { ok: true; value: T } | { ok: false; error: E };
