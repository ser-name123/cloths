import type { Metadata } from 'next';
import GalleryStudio from '@/components/GalleryStudio';

export const metadata: Metadata = {
  title: 'Production Gallery | UNIFORM STUDIO 81',
  description:
    'Browse 77+ real custom uniform, industrial workwear, hospitality, healthcare scrub, and embroidery production photos from Uniform Studio 81.',
};

export default function GalleryPage() {
  return <GalleryStudio />;
}
