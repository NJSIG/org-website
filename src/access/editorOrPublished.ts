import { userHasRoles } from '@/utilities/userHasRoles';
import { Access } from 'payload';

// Allow access to editors or more privileged users OR when the collection item is published
// This can be used to allow privileged users to view content that is not yet publicly available

export const editorOrPublished: Access = ({ req: { user } }) => {
  if (user && userHasRoles(user, ['editor', 'admin'])) {
    return true;
  }

  return {
    _status: {
      equals: 'published',
    },
  };
};
