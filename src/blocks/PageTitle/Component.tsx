import DynamicIcon from '@/components/DynamicIcon';
import { PageHeader, PageTitle } from '@/components/PageHeader';
import { RichText } from '@/components/RichText';
import { PageTitleBlock as PageTitleBlockProps } from '@/payload-types';
import { cn } from '@/utilities/cn';
import { hasText } from '@payloadcms/richtext-lexical/shared';

export const PageTitleBlock: React.FC<PageTitleBlockProps> = ({
  padding,
  background,
  iconPosition,
  icon,
  title,
  subtitle,
}) => {
  return (
    <PageHeader padding={padding} background={background}>
      <PageTitle className="flex items-center gap-4">
        <span className={cn({ 'order-1': iconPosition === 'before' })}>{title}</span>
        {iconPosition !== 'hidden' && icon && <DynamicIcon name={icon} size={40} />}
      </PageTitle>
      {hasText(subtitle) && (
        <RichText
          data={subtitle}
          className={cn('prose-azure', {
            'pl-14': iconPosition === 'before',
          })}
        />
      )}
    </PageHeader>
  );
};
