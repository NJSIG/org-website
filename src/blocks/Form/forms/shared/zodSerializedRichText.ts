import { z } from 'zod';

const lexicalState = z.looseObject({
  root: z.looseObject({
    type: z.string(),
    children: z.array(
      z.looseObject({
        type: z.string(),
        version: z.number(),
      }),
    ),
    direction: z.enum(['ltr', 'rtl']).nullable(),
    format: z.enum(['left', 'start', 'center', 'right', 'end', 'justify', '']),
    indent: z.number(),
    version: z.number(),
  }),
});

export const zodSerializedRichText = z
  .string()
  .transform((value, ctx) => {
    try {
      return JSON.parse(value) as unknown;
    } catch {
      ctx.addIssue({
        code: 'custom',
        message: 'Invalid JSON',
      });

      return z.NEVER;
    }
  })
  .pipe(lexicalState);
