import { Access } from 'payload';

// Deny access for everyone, including admins
// This is useful for denying editing rights to all users
export const nobody: Access = () => false;
