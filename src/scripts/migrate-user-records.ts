/**
 * One-time migration: Recover user records from a breaking change to the `users` collection.
 *
 * The collection changed in two ways:
 *   - `firstName` and `lastName` became required. Users missing either value are given the placeholders
 *     `NJSIG` (first name) and `USER` (last name).
 *   - The single-select `role` field was replaced by the multi-select `roles` field. Every user ends up with the
 *     `user` role plus whatever role they were originally assigned.
 *
 * Back up the database or run this against a copy of production data first.
 *
 * `role` is no longer part of the generated `User` type and Payload strips fields that are not in the schema, so
 * the legacy values are read directly from the MongoDB collection. Once its value has been carried over into
 * `roles`, the legacy `role` property is removed from the document with a MongoDB `$unset`.
 *
 * This script takes no arguments or environment variables. It is safe to re-run: users that already match the
 * desired shape and no longer have a `role` property are skipped and not updated.
 *
 * Usage Examples:
 *
 * PowerShell / Command Prompt (cmd) / Linux/macOS (Bash/Shell in Container):
 *   pnpm exec payload run scripts/migrate-user-records.ts
 */

import type { User } from '@/payload-types';
import config from '@payload-config';
import type { MongooseAdapter } from '@payloadcms/db-mongodb';
import { getPayload } from 'payload';

type Roles = NonNullable<User['roles']>;
type Role = Roles[number];

type LegacyUser = Omit<User, 'roles'> & {
  roles?: Role[] | null;
};

const USER_COLLECTION = 'users';
const PAGE_SIZE = 100;
const PLACEHOLDER_FIRST_NAME = 'NJSIG';
const PLACEHOLDER_LAST_NAME = 'USER';
const VALID_ROLES: readonly Role[] = ['user', 'agent', 'editor', 'admin'];

const isRole = (value: unknown): value is Role => VALID_ROLES.includes(value as Role);
const hasText = (value: string | null | undefined): value is string => Boolean(value?.trim());

function buildRoles(user: LegacyUser, legacyRole: unknown): Role[] {
  const combined = new Set<Role>(['user']);

  for (const role of [...(user.roles ?? []), legacyRole]) {
    if (isRole(role)) combined.add(role);
  }

  // Stable order so comparisons against existing values are deterministic
  return VALID_ROLES.filter((role) => combined.has(role));
}

async function main() {
  const payload = await getPayload({ config });
  const rawCollection = (payload.db as MongooseAdapter).collections[USER_COLLECTION].collection;

  // `payload.find` strips fields that aren't in the schema, so `role` is never visible on the returned
  // docs. Read it straight from MongoDB instead; this also finds users that were already migrated by an
  // earlier version of this script but still carry a `role` property.
  const legacyDocs = await rawCollection
    .find({ role: { $exists: true } })
    .project<{ _id: unknown; role: unknown }>({ role: 1 })
    .toArray();
  const legacyRoles = new Map(legacyDocs.map((doc) => [String(doc._id), doc]));

  let page = 1;
  let hasNextPage = true;
  let updated = 0;
  let skipped = 0;
  const failed: { email: string; error: string }[] = [];

  while (hasNextPage) {
    const { docs, nextPage } = await payload.find({
      collection: USER_COLLECTION,
      depth: 0,
      limit: PAGE_SIZE,
      page,
      sort: 'id', // Stable ordering so pagination stays consistent while documents are updated
    });

    for (const doc of docs) {
      const user = doc as unknown as LegacyUser;
      const legacy = legacyRoles.get(String(user.id));
      const roles = buildRoles(user, legacy?.role);
      const currentRoles = [...(user.roles ?? [])].sort().join(',');
      const data: Partial<Pick<User, 'firstName' | 'lastName' | 'roles'>> = {};
      const hasLegacyRole = legacy !== undefined;

      if (!hasText(user.firstName)) data.firstName = PLACEHOLDER_FIRST_NAME;
      if (!hasText(user.lastName)) data.lastName = PLACEHOLDER_LAST_NAME;
      if (currentRoles !== [...roles].sort().join(',')) data.roles = roles;

      if (Object.keys(data).length === 0 && !hasLegacyRole) {
        skipped += 1;
        continue;
      }

      try {
        if (Object.keys(data).length > 0) {
          await payload.update({ collection: USER_COLLECTION, id: user.id, data });
        }

        // Runs after the update so `role` is only dropped once its value has been carried over into `roles`.
        if (hasLegacyRole) {
          await rawCollection.updateOne({ _id: legacy._id as never }, { $unset: { role: '' } });
        }

        updated += 1;
      } catch (error) {
        failed.push({
          email: user.email,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }

    console.log(`Processed page ${page} (${docs.length} users)`);
    hasNextPage = Boolean(nextPage);
    page += 1;
  }

  console.info(`\nDone. Updated: ${updated}, Skipped: ${skipped}, Failed: ${failed.length}`);

  if (failed.length) {
    console.info(
      'Failed (re-running this script is safe, already migrated users will be skipped):',
    );
    failed.forEach((f) => console.warn(`    - ${f.email}: ${f.error}`));
    process.exitCode = 1;
  }
}

await main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Migration script crashed:', error);
    process.exit(1);
  });
