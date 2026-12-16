import { hasText } from '@payloadcms/richtext-lexical/shared';
import { z } from 'zod';
import { zodSerializedRichText } from '../shared/zodSerializedRichText';

// This `baseSchema` excludes the common law questions. We use a
// discriminated union to add specific validation for common law fields
// when required. This provides better typing for the form data.
const baseSchema = z.object({
  requestor: z.object({
    firstName: z.string('First Name is required.').trim(),
    middleInitial: z.string().trim().max(1, 'Enter middle initial only.').optional(),
    lastName: z.string('Last Name is required.').trim(),
    email: z.email({
      error: (issue) => {
        if (issue.input === undefined) {
          return 'Email is required.';
        }

        return 'Must be a valid email address.';
      },
    }),
    streetAddress: z.string('Street Address is required.').trim(),
    city: z.string('City is required.').trim(),
    state: z.enum(
      [
        'AL',
        'AK',
        'AS',
        'AZ',
        'AR',
        'CA',
        'CO',
        'CT',
        'DE',
        'DC',
        'FL',
        'GA',
        'GU',
        'HI',
        'ID',
        'IL',
        'IN',
        'IA',
        'KS',
        'KY',
        'LA',
        'ME',
        'MD',
        'MA',
        'MI',
        'MN',
        'MS',
        'MO',
        'MT',
        'NE',
        'NV',
        'NH',
        'NJ',
        'NM',
        'NY',
        'NC',
        'ND',
        'MP',
        'OH',
        'OK',
        'OR',
        'PA',
        'PR',
        'RI',
        'SC',
        'SD',
        'TN',
        'TX',
        'UT',
        'VT',
        'VI',
        'VA',
        'WA',
        'WV',
        'WI',
        'WY',
      ],
      {
        error: (issue) => {
          if (issue.input === undefined) {
            return 'State is required.';
          }

          return 'Invalid state or territory.';
        },
      },
    ),
    zipCode: z.string('Zip Code is required.').trim().length(5, 'Zip Code must be 5 digits.'),
    phone: z
      .string('Phone is required.')
      .trim()
      .min(10, 'Phone Number must be at least 10 digits.')
      .max(15, 'Phone Number must be at most 15 digits.'),
    fax: z
      .string()
      .trim()
      .min(10, 'Fax Number must be at least 10 digits.')
      .max(15, 'Fax Number must be at most 15 digits.')
      .optional(),
  }),
  declarations: z.object({
    wasConvicted: z.enum(['yes', 'no'], {
      error: (issue) => {
        if (issue.input === undefined) {
          return 'Response is required.';
        }

        return 'Invalid value.';
      },
    }),
    forCommercialUse: z.enum(['yes', 'no'], {
      error: (issue) => {
        if (issue.input === undefined) {
          return 'Response is required.';
        }

        return 'Invalid value.';
      },
    }),
    forLegalProceeding: z.enum(['yes', 'no'], {
      error: (issue) => {
        if (issue.input === undefined) {
          return 'Response is required.';
        }

        return 'Invalid value.';
      },
    }),
  }),
  request: z.object({
    preferredDeliveryMethod: z.enum(['pick-up', 'us-mail', 'on-site', 'fax', 'email'], {
      error: (issue) => {
        if (issue.input === undefined) {
          return 'Delivery method is required.';
        }

        return 'Invalid delivery method.';
      },
    }),
    description: zodSerializedRichText.refine(hasText, {
      message: 'Request is required.',
    }),
  }),
  readRightsAndPayment: z.boolean().refine((b) => b === true, {
    error: () => 'Acknowledgment is required.',
  }),
  eSignConsent: z.boolean().refine((b) => b === true, {
    error: () => 'E-Sign Consent is required.',
  }),
  eSignature: z.string('E-Signature is required.').trim(),
});

export const opraSchema = z.discriminatedUnion('underCommonLaw', [
  baseSchema.extend({
    underCommonLaw: z.literal(false),
    commonLawInterest: zodSerializedRichText.optional(),
  }),
  baseSchema.extend({
    underCommonLaw: z.literal(true),
    commonLawInterest: zodSerializedRichText.refine(hasText, {
      message: 'Common Law Interest is required.',
    }),
  }),
]);

export type OpraFormValues = z.infer<typeof opraSchema>;

export type OpraFormState = {
  status: 'idle' | 'processing' | 'success' | 'error';
  message?: string;
  errors?: Partial<Record<keyof z.infer<typeof opraSchema>, string[]>>;
  values?: z.infer<typeof opraSchema>;
};

export const initialState: OpraFormState = {
  status: 'idle',
};
