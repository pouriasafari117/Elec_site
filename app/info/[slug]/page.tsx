import { Suspense } from 'react';
import { InfoView } from '../info-view';

const SLUGS = ['faq', 'shipping', 'returns', 'contact', 'about'] as const;

export function generateStaticParams() {
  return SLUGS.map(slug => ({ slug }));
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <Suspense fallback={<div className="mx-auto min-h-[40vh] max-w-[860px] px-4 py-14"><div className="skeleton h-10 w-48 rounded-(--r-md)" /></div>}>
      <InfoView slug={slug} />
    </Suspense>
  );
}
