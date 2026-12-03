import { anyone, editor } from '@/access';
import { linkField } from '@/fields/Link';
import { linkGroupField } from '@/fields/LinkGroup';
import { lucideIconPickerField } from '@/fields/LucideIconPicker';
import { GlobalConfig } from 'payload';
import { revalidateHeaderHook } from './hooks/revalidateHeaderHook';

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: anyone,
    update: editor,
  },
  fields: [
    {
      name: 'navGroups',
      label: 'Navigation',
      labels: {
        singular: 'Navigation Group',
        plural: 'Navigation Groups',
      },
      type: 'array',
      localized: true,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          admin: {
            description:
              'Group label for the navigation links, will be displayed as the button text in the header.',
          },
        },
        {
          name: 'callout',
          type: 'group',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
              maxLength: 100,
            },
            {
              name: 'text',
              type: 'textarea',
              required: true,
              maxLength: 300,
            },
            linkField({
              appearances: false,
              destinations: ['reference'],
              disableNewTab: true,
              overrides: {
                name: 'calloutLink',
                label: 'Callout Link',
              },
            }),
          ],
          admin: {
            hideGutter: true,
            description:
              'Callouts occupy the first column of a navigation group, they display descriptive copy and a call to action.',
          },
        },
        {
          name: 'links',
          type: 'group',
          admin: {
            hideGutter: true,
            description:
              'Links are shown in two columns on desktop. On mobile the columns stack vertically.',
          },
          fields: [
            {
              type: 'row',
              admin: {
                className: 'njsig__two-column-row',
              },
              fields: [
                {
                  name: 'colOne',
                  label: 'Column One',
                  labels: {
                    singular: 'Link',
                    plural: 'Links',
                  },
                  type: 'array',
                  fields: [
                    linkField({
                      appearances: false,
                      destinations: ['reference'],
                      disableNewTab: true,
                      disableLabel: true,
                      overrides: {
                        fields: [
                          {
                            type: 'row',
                            fields: [
                              lucideIconPickerField({
                                overrides: {
                                  name: 'linkIcon',
                                  label: 'Link Icon',
                                  admin: {
                                    width: '30%',
                                  },
                                },
                              }),
                              {
                                name: 'linkTitle',
                                type: 'text',
                                required: true,
                                maxLength: 80,
                                admin: {
                                  description:
                                    'The primary link text should be a page title or concise label.',
                                  width: '70%',
                                },
                              },
                            ],
                          },
                          {
                            name: 'linkDescription',
                            type: 'textarea',
                            required: false,
                            maxLength: 200,
                            admin: {
                              description:
                                'The secondary link text should be a short description of the link.',
                            },
                          },
                        ],
                      },
                    }),
                  ],
                  admin: {
                    initCollapsed: true,
                    components: {
                      RowLabel: '@/globals/Header/admin/NavLinkLabel',
                    },
                  },
                },
                {
                  name: 'colTwo',
                  label: 'Column Two',
                  labels: {
                    singular: 'Link',
                    plural: 'Links',
                  },
                  type: 'array',
                  fields: [
                    linkField({
                      appearances: false,
                      destinations: ['reference'],
                      disableNewTab: true,
                      disableLabel: true,
                      overrides: {
                        fields: [
                          {
                            type: 'row',
                            fields: [
                              lucideIconPickerField({
                                overrides: {
                                  name: 'linkIcon',
                                  label: 'Link Icon',
                                  admin: {
                                    width: '30%',
                                  },
                                },
                              }),
                              {
                                name: 'linkTitle',
                                type: 'text',
                                required: true,
                                maxLength: 80,
                                admin: {
                                  description:
                                    'The primary link text should be a page title or concise label.',
                                  width: '70%',
                                },
                              },
                            ],
                          },
                          {
                            name: 'linkDescription',
                            type: 'textarea',
                            required: false,
                            maxLength: 200,
                            admin: {
                              description:
                                'The secondary link text should be a short description of the link.',
                            },
                          },
                        ],
                      },
                    }),
                  ],
                  admin: {
                    initCollapsed: true,
                    components: {
                      RowLabel: '@/globals/Header/admin/NavLinkLabel',
                    },
                  },
                },
              ],
            },
          ],
        },
      ],
      admin: {
        components: {
          RowLabel: '@/globals/Header/admin/NavGroupLabel',
        },
      },
    },
    linkGroupField({
      appearances: ['cta'],
      variants: {
        styles: false,
        colors: ['primary', 'accent'],
        sizes: false,
        icons: ['before'],
        microInteractions: ['none', 'wiggle'],
      },
      destinations: ['reference'],
      disableNewTab: true,
      overrides: {
        name: 'ctaButtons',
        localized: true,
        label: 'Call to Action Buttons',
        labels: {
          singular: 'Call to Action Button',
          plural: 'Call to Action Buttons',
        },
        maxRows: 3,
      },
    }),
  ],
  hooks: {
    afterChange: [revalidateHeaderHook],
  },
};
