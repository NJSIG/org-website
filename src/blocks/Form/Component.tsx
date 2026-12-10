import { FormBlock as FormBlockProps, SiteSettings } from '@/payload-types';
import { getCachedGlobal } from '@/utilities/getCachedGlobal';
import { OpraForm } from './forms/opra';

export const FormBlock: React.FC<FormBlockProps> = async ({ formType }) => {
  const siteSettings: SiteSettings = (await getCachedGlobal('site-settings')()) as SiteSettings;

  switch (formType) {
    case 'opra':
      return <OpraForm {...siteSettings.opra} />;
    default:
      return null;
  }
};
