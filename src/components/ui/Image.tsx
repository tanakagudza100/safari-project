// ===== OPTIMIZED IMAGE COMPONENT =====
// Next.js Image wrapper with Wilderness optimizations

import NextImage from 'next/image';
import { ImageProps } from '@/types';
import { getOptimizedImageProps } from '@/lib/images';
import { cn } from '@/lib/utils';

export function WildernessImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  fill = false,
  ...props
}: ImageProps & Omit<React.ComponentProps<typeof NextImage>, 'src' | 'alt'>) {
  const optimizedProps = getOptimizedImageProps(src, alt, priority);
  
  if (fill) {
    return (
      <NextImage
        {...optimizedProps}
        fill
        className={cn('object-cover', className)}
        {...props}
      />
    );
  }
  
  return (
    <NextImage
      {...optimizedProps}
      width={width}
      height={height}
      className={cn('object-cover', className)}
      {...props}
    />
  );
}