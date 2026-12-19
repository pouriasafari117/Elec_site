import { ORDERS } from '@/lib/data';
import { AccountOrderDetail } from './order-view';

export function generateStaticParams() {
  return ORDERS.map(o => ({ number: o.number }));
}

export default async function AccountOrderPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  return <AccountOrderDetail number={decodeURIComponent(number)} />;
}
