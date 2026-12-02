import { User } from '@/payload-types';

export function userHasRoles(user: User, roles: User['roles'][number][]): boolean {
  return Boolean(user.roles.some((r) => roles.includes(r)));
}
