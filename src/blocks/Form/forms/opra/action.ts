'use server';

import { parseWithZod } from '@conform-to/zod/v4';
import config from '@payload-config';
import { getPayload } from 'payload';
import { opraSchema } from './schema';

export async function submitOpraRequest(prevState: unknown, formData: FormData) {
  const payload = await getPayload({ config });
  const submission = parseWithZod(formData, { schema: opraSchema });

  // Validation failure
  if (submission.status !== 'success') {
    return submission.reply();
  }

  try {
    // Pase Rich text into JSON for Payload
    submission.value.request.description = JSON.parse(formData.get('description') as string);
    submission.value.commonLawInterest = JSON.parse(formData.get('commonLawInterest') as string);

    await payload.create({ collection: 'opra-requests', data: submission.value });

    // TODO: Kick off a task to generate a PDF and send confirmation/submission emails
  } catch (err) {
    payload.logger.error(err);

    return submission.reply({
      formErrors: ['Something went wrong on our end, please try again.'],
    });
  }

  return submission.reply({ resetForm: true });
}
