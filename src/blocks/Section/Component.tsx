import { CMSButtonBlock } from '@/blocks/CMSButton/Component';
import { CollectionListBlock } from '@/blocks/CollectionList/Component';
import { EmphasizedListBlock } from '@/blocks/EmphasizedList/Component';
import { EventTilesBlock } from '@/blocks/EventTiles/Component';
import { IconListBlock } from '@/blocks/IconList/Component';
import { ImageCalloutBlock } from '@/blocks/ImageCallout/Component';
import { MetricsBlock } from '@/blocks/Metrics/Component';
import { OptimizedImageBlock } from '@/blocks/OptimizedImage/Component';
import { RelatedCardsBlock } from '@/blocks/RelatedCards/Component';
import { SectionBlock as BaseSectionBlockProps } from '@/payload-types';
import { cn } from '@/utilities/cn';
import { FormBlock } from '../Form/Component';
import { SectionColumnsBlock } from './blocks/SectionColumns/Component';
import { SectionContentBlock } from './blocks/SectionContent/Component';
import { SectionTitleBlock } from './blocks/SectionTitle/Component';

export type SectionBlockProps = BaseSectionBlockProps & {
  searchParams?: Record<string, string | string[] | undefined>;
};

const sectionBlockComponents = {
  cmsButton: CMSButtonBlock,
  collectionList: CollectionListBlock,
  emphasizedList: EmphasizedListBlock,
  eventTiles: EventTilesBlock,
  form: FormBlock,
  iconList: IconListBlock,
  imageCallout: ImageCalloutBlock,
  metrics: MetricsBlock,
  optimizedImage: OptimizedImageBlock,
  relatedCards: RelatedCardsBlock,
  sectionCols: SectionColumnsBlock,
  sectionContent: SectionContentBlock,
  sectionTitle: SectionTitleBlock,
};

export const SectionBlock: React.FC<SectionBlockProps> = ({
  contentWidth,
  backgroundStyle,
  sectionBlocks,
  searchParams,
}) => {
  const hasBlocks = sectionBlocks && Array.isArray(sectionBlocks) && sectionBlocks.length > 0;

  if (hasBlocks) {
    return (
      <section
        className={cn('flex flex-col px-4 py-12 lg:px-6', {
          'bg-azure-to-r dark': backgroundStyle === 'azureGradient',
          'bg-azure-100': backgroundStyle === 'azureLight',
        })}
      >
        <div
          className={cn('group/section mx-auto w-full', {
            'content-width-narrow max-w-section-narrow': contentWidth === 'narrow',
            'content-width-normal max-w-section': contentWidth === 'normal',
            'content-width-wide max-w-section-wide': contentWidth === 'wide',
          })}
        >
          {sectionBlocks.map((block) => {
            try {
              const { blockType } = block;

              if (blockType && blockType in sectionBlockComponents) {
                const SectionBlock =
                  sectionBlockComponents[blockType as keyof typeof sectionBlockComponents];

                /* @ts-expect-error There will be mismatches between expected types here */
                return <SectionBlock key={block.id} searchParams={searchParams} {...block} />;
              }
            } catch (error) {
              console.error(`Error rendering section block:`, block, error);
            }

            return null;
          })}
        </div>
      </section>
    );
  }

  return null;
};
