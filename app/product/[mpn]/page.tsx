import { PRODUCTS } from '@/lib/data';
import { ProductView } from './product-view';

export function generateStaticParams() {
  return PRODUCTS.map(p => ({ mpn: p.mpn }));
}

export default async function ProductPage({ params }: { params: Promise<{ mpn: string }> }) {
  const { mpn } = await params;
  return <ProductView mpn={decodeURIComponent(mpn)} />;
}
