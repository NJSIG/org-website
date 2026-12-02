import { User } from '@/payload-types';
import { userHasRoles } from '@/utilities/userHasRoles';
import { AccessArgs, FieldAccessArgs } from 'payload';

type isEditor = (args: AccessArgs<User> | FieldAccessArgs<User>) => boolean;

// Allow access to editor (or more privileged) users only
// This is useful for collections or global settings that should only be accessible to editor users

export const editor: isEditor = ({ req: { user } }) => {
  if (user && userHasRoles(user, ['editor', 'admin'])) {
    return true;
  }

  return false;
};
