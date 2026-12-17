import { cn } from '@/utilities/cn';
import { cva, VariantProps } from 'class-variance-authority';

export const pageHeaderVariants = cva('px-6', {
  variants: {
    padding: {
      spacious: 'py-10',
      cozy: 'py-6',
      compact: 'py-2',
    },
    background: {
      light: 'bg-njsig-background text-njsig-shade',
      dark: 'bg-njsig-shade text-njsig-background dark',
      none: 'text-njsig-shade bg-transparent',
    },
  },
  defaultVariants: {
    padding: 'spacious',
    background: 'light',
  },
});

export const PageHeader: React.FC<
  {
    children: React.ReactNode;
    outerClassName?: string;
    innerClassName?: string;
  } & VariantProps<typeof pageHeaderVariants>
> = ({ children, outerClassName, innerClassName, padding, background }) => {
  return (
    <div className={cn(pageHeaderVariants({ padding, background }), outerClassName)}>
      <div className={cn('mx-auto flex max-w-7xl flex-col gap-4', innerClassName)}>{children}</div>
    </div>
  );
};

export const PageTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  return <h2 className={cn('text-3xl font-extrabold', className)}>{children}</h2>;
};

export const PageSubtitle: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  return <p className={cn('prose prose-lg prose-azure', className)}>{children}</p>;
};
