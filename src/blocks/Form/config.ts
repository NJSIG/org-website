import { uiTipField } from '@/fields/UITip';
import { Block } from 'payload';
import { FormTypeOptions } from './types';

const formOptions: FormTypeOptions = {
  opra: { label: 'Opra', value: 'opra' },
};

export const Form: Block = {
  slug: 'form',
  interfaceName: 'formBlock',
  admin: {
    group: 'Buttons & Content',
    images: {
      thumbnail: {
        url: '/blocks/form/thumb.png',
        alt: 'Form',
      },
      icon: {
        url: '/blocks/form/icon.svg',
        alt: 'Form',
      },
    },
  },
  fields: [
    uiTipField([
      'Use this block to place the desired form into a page.',
      'Form settings are typically found in the Site Settings Global configuration.',
    ]),
    {
      type: 'select',
      name: 'formType',
      options: Object.values(formOptions),
      required: true,
    },
  ],
};
