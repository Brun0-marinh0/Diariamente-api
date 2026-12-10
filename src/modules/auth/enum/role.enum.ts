export const Role = {
  Admin: 'admin',
  Psychologist: 'psychologist',
  Patient: 'patient',
} as const;

export type Role = (typeof Role)[keyof typeof Role];
