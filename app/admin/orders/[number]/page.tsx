import { ORDERS } from '@/lib/data';
import { AdminOrderDetail } from './order-view';

export function generateStaticParams() {
  return ORDERS.map(o => ({ number: o.number }));
}

export default async function AdminOrderPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  return <AdminOrderDetail number={decodeURIComponent(number)} />;
}
