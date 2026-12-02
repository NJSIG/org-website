import { User } from '@/payload-types';
import { userHasRoles } from '@/utilities/userHasRoles';
import { AccessArgs, FieldAccessArgs } from 'payload';

type isAgent = (args: AccessArgs<User> | FieldAccessArgs<User>) => boolean;

// Allow access to agents (or more privileged) users only
// This is useful for collections or global settings that should only be accessible to agent users

export const agent: isAgent = ({ req: { user } }) => {
  if (user && userHasRoles(user, ['agent', 'admin'])) {
    return true;
  }

  return false;
};
