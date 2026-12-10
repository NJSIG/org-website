import { admin } from '@/access';
import { GlobalConfig, TextFieldSingleValidation } from 'payload';

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  typescript: {
    interface: 'SiteSettings',
  },
  access: {
    read: admin,
    update: admin,
  },
  fields: [
    {
      name: 'opra',
      label: 'OPRA Request Form',
      type: 'group',
      required: true,
      fields: [
        {
          name: 'disableForm',
          type: 'checkbox',
          label: 'Disable the OPRA Form',
          admin: {
            description: 'Disabling the form will prevent users from submitting requests.',
          },
        },
        {
          name: 'disabledMessage',
          type: 'text',
          label: 'Disabled Message',
          validate: ((value, { siblingData }) => {
            const formDisabled = (siblingData as { disableForm?: boolean })?.disableForm;

            if (formDisabled && !value) {
              return 'Disabled message is required when form is disabled.';
            }
            return true;
          }) as TextFieldSingleValidation,
          admin: {
            description: 'This message will be shown when the form is disabled.',
            condition: (_, siblingData) => siblingData.disableForm,
          },
        },
        {
          name: 'recipients',
          type: 'array',
          required: true,
          minRows: 1,
          maxRows: 10,
          admin: {
            description: 'Each recipient will receive the OPRA request email.',
          },
          fields: [
            {
              name: 'type',
              type: 'select',
              options: [
                { label: 'TO', value: 'to' },
                { label: 'CC', value: 'cc' },
                { label: 'BCC', value: 'bcc' },
              ],
              defaultValue: 'to',
              required: true,
              admin: {
                isClearable: false,
                width: '20%',
              },
            },
            {
              name: 'email',
              type: 'email',
              required: true,
              admin: {
                width: '80%',
              },
            },
          ],
        },
        {
          name: 'sendConfirmationEmail',
          type: 'checkbox',
          label: 'Send Confirmation Email',
          defaultValue: true,
          admin: {
            description: 'Send a confirmation email to the requester.',
          },
        },
      ],
    },
  ],
};
