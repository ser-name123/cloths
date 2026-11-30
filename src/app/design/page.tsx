import type { Metadata } from 'next';
import ProductDesignerStudio from '@/components/ProductDesignerStudio';

export const metadata: Metadata = {
  title: 'Online Design Studio | UNIFORM STUDIO 81 — Custom Apparel & Uniforms',
  description:
    'Design custom Dri-Fit sports jerseys, corporate polos, winter jackets, coveralls, and uniforms online with multi-layer text, curved text, cliparts, and artwork uploads.',
};

export default function DesignStudioPage() {
  return <ProductDesignerStudio />;
}
