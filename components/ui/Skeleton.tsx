import { cn } from '@/lib/utils';

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        'bg-muted before:animate-shimmer before:via-foreground/6 relative overflow-hidden rounded-md before:absolute before:inset-0 before:bg-linear-to-r before:from-transparent before:to-transparent',
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
