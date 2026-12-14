import { RichText } from '@/components/RichText';
import { SectionContentBlock as SectionContentBlockProps } from '@/payload-types';
import { cn } from '@/utilities/cn';

export const SectionContentBlock: React.FC<SectionContentBlockProps> = ({
  centerBlock,
  fullWidth,
  finePrint,
  content,
}) => {
  return (
    <RichText
      data={content}
      className={cn('not-last:mb-8 group-[.is-columns]:mb-0', {
        'group-[.content-width-normal]/section:max-w-section-content group-[.content-width-wide]/section:max-w-section-wide-content mx-auto':
          centerBlock,
        'max-w-full': fullWidth,
        'leading-snug': finePrint,
      })}
      enableGutter={false}
    />
  );
};
