import { admin, agent, anyone } from '@/access';
import { patternField } from '@/fields/Pattern';
import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical';
import { hasText } from '@payloadcms/richtext-lexical/shared';
import { CollectionConfig } from 'payload';

export const OpraRequests: CollectionConfig = {
  slug: 'opra-requests',
  labels: {
    singular: 'OPRA Request',
    plural: 'OPRA Requests',
  },
  access: {
    read: agent,
    create: anyone,
    update: admin,
    delete: admin,
  },
  trash: true,
  admin: {
    defaultColumns: [
      'status',
      'requestor.firstName',
      'requestor.lastName',
      'requestSummary',
      'createdAt',
    ],
    useAsTitle: 'requestSummary',
    group: 'Values Collection',
  },
  fields: [
    {
      name: 'requestSummary',
      type: 'text',
      maxLength: 200,
      required: true,
      admin: {
        description: 'A brief summary of the request',
      },
    },
    {
      name: 'requestor',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'firstName',
              type: 'text',
              required: true,
              admin: {
                width: '40%',
              },
            },
            {
              name: 'middleInitial',
              type: 'text',
              maxLength: 1,
              admin: {
                width: '20%',
              },
            },
            {
              name: 'lastName',
              type: 'text',
              required: true,
              admin: {
                width: '40%',
              },
            },
          ],
        },
        {
          name: 'email',
          type: 'email',
          required: true,
        },
        {
          name: 'streetAddress',
          type: 'text',
          required: true,
        },
        {
          type: 'row',
          fields: [
            {
              name: 'city',
              type: 'text',
              required: true,
              admin: {
                width: '50%',
              },
            },
            {
              name: 'state',
              type: 'select',
              required: true,
              options: [
                { label: 'Alabama', value: 'AL' },
                { label: 'Alaska', value: 'AK' },
                { label: 'Arizona', value: 'AZ' },
                { label: 'Arkansas', value: 'AR' },
                { label: 'California', value: 'CA' },
                { label: 'Colorado', value: 'CO' },
                { label: 'Connecticut', value: 'CT' },
                { label: 'Delaware', value: 'DE' },
                { label: 'Florida', value: 'FL' },
                { label: 'Georgia', value: 'GA' },
                { label: 'Hawaii', value: 'HI' },
                { label: 'Idaho', value: 'ID' },
                { label: 'Illinois', value: 'IL' },
                { label: 'Indiana', value: 'IN' },
                { label: 'Iowa', value: 'IA' },
                { label: 'Kansas', value: 'KS' },
                { label: 'Kentucky', value: 'KY' },
                { label: 'Louisiana', value: 'LA' },
                { label: 'Maine', value: 'ME' },
                { label: 'Maryland', value: 'MD' },
                { label: 'Massachusetts', value: 'MA' },
                { label: 'Michigan', value: 'MI' },
                { label: 'Minnesota', value: 'MN' },
                { label: 'Mississippi', value: 'MS' },
                { label: 'Missouri', value: 'MO' },
                { label: 'Montana', value: 'MT' },
                { label: 'Nebraska', value: 'NE' },
                { label: 'Nevada', value: 'NV' },
                { label: 'New Hampshire', value: 'NH' },
                { label: 'New Jersey', value: 'NJ' },
                { label: 'New Mexico', value: 'NM' },
                { label: 'New York', value: 'NY' },
                { label: 'North Carolina', value: 'NC' },
                { label: 'North Dakota', value: 'ND' },
                { label: 'Ohio', value: 'OH' },
                { label: 'Oklahoma', value: 'OK' },
                { label: 'Oregon', value: 'OR' },
                { label: 'Pennsylvania', value: 'PA' },
                { label: 'Rhode Island', value: 'RI' },
                { label: 'South Carolina', value: 'SC' },
                { label: 'South Dakota', value: 'SD' },
                { label: 'Tennessee', value: 'TN' },
                { label: 'Texas', value: 'TX' },
                { label: 'Utah', value: 'UT' },
                { label: 'Vermont', value: 'VT' },
                { label: 'Virginia', value: 'VA' },
                { label: 'Washington', value: 'WA' },
                { label: 'West Virginia', value: 'WV' },
                { label: 'Wisconsin', value: 'WI' },
                { label: 'Wyoming', value: 'WY' },
              ],
              admin: {
                width: '20%',
              },
            },
            patternField({
              overrides: {
                name: 'zipCode',
                type: 'text',
                required: true,
                minLength: 5,
                maxLength: 5,
                admin: {
                  width: '20%',
                },
              },
              pattern: {
                format: '#####',
                prefix: '',
                allowEmptyFormatting: false,
              },
            }),
          ],
        },
        {
          type: 'row',
          fields: [
            patternField({
              overrides: {
                name: 'phone',
                type: 'text',
                required: true,
                admin: {
                  placeholder: '% 20',
                  width: '50%',
                },
              },
              pattern: {
                format: '+1 (###) ### ####',
                prefix: '% ',
                allowEmptyFormatting: true,
                mask: '_',
              },
            }),
            patternField({
              overrides: {
                name: 'fax',
                type: 'text',
                admin: {
                  placeholder: '% 20',
                  width: '50%',
                },
              },
              pattern: {
                format: '+1 (###) ### ####',
                prefix: '% ',
                allowEmptyFormatting: true,
                mask: '_',
              },
            }),
          ],
        },
        {
          name: 'preferredDeliveryMethod',
          type: 'radio',
          options: [
            { label: 'Pick-up', value: 'pick-up' },
            { label: 'US Mail', value: 'us-mail' },
            { label: 'On-Site Inspection', value: 'on-site' },
            { label: 'Fax', value: 'fax' },
            { label: 'E-mail', value: 'email' },
          ],
          required: true,
          admin: {
            layout: 'horizontal',
          },
        },
      ],
    },
    {
      name: 'certifications',
      type: 'group',
      fields: [
        {
          name: 'convicted',
          type: 'radio',
          label:
            'Has the requestor been convicted of any indictable offense under the laws of New Jersey, any other state, or the United States?',
          options: [
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
            { label: 'Unknown', value: 'unknown' },
          ],
          required: true,
          admin: {
            layout: 'horizontal',
          },
        },
        {
          name: 'commercialUse',
          type: 'radio',
          label: 'Will the requested records be used for a commercial purpose?',
          options: [
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
            { label: 'Unknown', value: 'unknown' },
          ],
          required: true,
          admin: {
            layout: 'horizontal',
          },
        },
        {
          name: 'legalProceeding',
          type: 'radio',
          label: 'Are the records being requested in connection with a legal proceeding?',
          options: [
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
            { label: 'Unknown', value: 'unknown' },
          ],
          required: true,
          admin: {
            layout: 'horizontal',
          },
        },
      ],
    },
    {
      name: 'request',
      type: 'group',
      fields: [
        {
          name: 'detail',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()];
            },
          }),
        },
        {
          name: 'underCommonLaw',
          type: 'checkbox',
          label: 'Are the records also being requested under common law?',
        },
        {
          name: 'commonLawInterest',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()];
            },
          }),
          validate: (
            /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
            value: any,
            { siblingData }: { siblingData: { underCommonLaw?: boolean } },
          ) => {
            const isCommonLaw = siblingData?.underCommonLaw;
            const hasContent = hasText(value);

            if (isCommonLaw && hasContent) {
              return true;
            }

            return 'A common law interest is required when the request is made under common law.';
          },
        },
      ],
    },
    {
      name: 'signature',
      type: 'group',
      fields: [
        {
          name: 'eSignConsent',
          type: 'checkbox',
          label: 'Consent for electronic signature',
          required: true,
        },
        {
          name: 'eSignature',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'meta',
      type: 'group',
      access: {
        create: admin,
        read: agent,
        update: admin,
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'status',
              type: 'select',
              defaultValue: 'submitted',
              options: [
                { label: 'Submitted', value: 'submitted' },
                { label: 'Processed', value: 'processed' },
                { label: 'Error', value: 'error' },
              ],
            },
            {
              name: 'processedAt',
              type: 'date',
            },
            {
              name: 'confirmedAt',
              type: 'date',
            },
          ],
        },
        {
          name: 'outsideSubmission',
          type: 'checkbox',
          admin: {
            description:
              'Validation is skipped on submissions entered by NJSIG Staff from outside sources.',
          },
        },
        {
          name: 'reprocess',
          type: 'checkbox',
          label: 'Reprocess this Submission?',
          admin: {
            description: 'Mark this submission to be reprocessed on the next job schedule.',
          },
        },
        {
          name: 'errorLog',
          type: 'array',
          fields: [
            {
              name: 'error',
              type: 'text',
              required: true,
            },
            {
              name: 'timestamp',
              type: 'date',
              required: true,
            },
          ],
        },
      ],
    },
  ],
};
