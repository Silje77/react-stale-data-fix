export type Status = 'Paid' | 'Open' | 'Overdue';
export type Filter = 'All' | Status;
export type Order = { id: string; customer: string; total: number; status: Status };

// Invented demo data.
const ORDERS: Order[] = [
  { id: '1041', customer: 'Customer A', total: 420, status: 'Paid' },
  { id: '1042', customer: 'Customer B', total: 185.5, status: 'Overdue' },
  { id: '1043', customer: 'Customer C', total: 960, status: 'Open' },
  { id: '1044', customer: 'Customer D', total: 74.9, status: 'Paid' },
  { id: '1045', customer: 'Customer E', total: 310, status: 'Overdue' },
];

/** Stands in for a server. The full list is slower than a filtered one, as it often is in real apps. */
export function fetchOrders(filter: Filter): Promise<Order[]> {
  const delay = filter === 'All' ? 1200 : 200;
  const rows = ORDERS.filter((o) => filter === 'All' || o.status === filter);
  return new Promise((resolve) => setTimeout(() => resolve(rows), delay));
}
