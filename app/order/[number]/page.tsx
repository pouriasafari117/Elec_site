import { Suspense } from 'react';
import { OrderView } from './order-view';

export function generateStaticParams() {
  return [{ number: 'DL-261219-0001' }];
}

export default async function OrderPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  return (
    <Suspense fallback={<div className="mx-auto min-h-[40vh] max-w-[860px] px-4 py-12"><div className="skeleton h-10 w-48 rounded-(--r-md)" /></div>}>
      <OrderView number={decodeURIComponent(number)} />
    </Suspense>
  );
}
