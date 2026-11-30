import { Auth } from './auth';

export async function findAuthUserByEmail(auth: Auth, email: string) {
  const { internalAdapter } = await auth.$context;

  return internalAdapter.findUserByEmail(email);
}
