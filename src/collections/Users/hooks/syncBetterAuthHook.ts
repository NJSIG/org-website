import { getAuth } from '@/lib/auth';
import { randomBytes } from 'crypto';
import { CollectionAfterChangeHook } from 'payload';

export const syncBetterAuthHook: CollectionAfterChangeHook = async ({ doc, operation }) => {
  if (operation === 'create') {
    const auth = await getAuth();

    const existing = await auth.api
      .listUsers({ query: { searchField: 'email', searchValue: doc.email, limit: 1 } })
      .catch(() => null);

    if (existing?.users?.length) {
      return;
    }

    await auth.api.createUser({
      body: {
        email: doc.email,
        name: `${doc.firstName} ${doc.lastName}`.trim(),
        password: randomBytes(24).toString('hex'), // Never surfaced to the user
        role: 'user', // This is the Better Auth role, not the CMS role
        data: {
          emailVerified: true, // We know the Payload users already own the associated email address, so pre-verify it in Better Auth
          twoFactorEnabled: true, // Email OTP needs no TOTP secret or backup codes
        },
      },
    });

    // TODO: Trigger first sign in email with Magic Link or Email-OTP for password creation
  }
};
