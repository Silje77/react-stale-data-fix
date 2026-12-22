import { useState } from 'react';
import type { Filter, Order } from './api';

const FILTERS: Filter[] = ['All', 'Open', 'Overdue', 'Paid'];

export function Orders({ useData }: { useData: (filter: Filter) => Order[] }) {
  const [filter, setFilter] = useState<Filter>('All');
  const orders = useData(filter);

  return (
    <main>
      <h1>Orders</h1>
      <div className="filters" role="group" aria-label="Filter by status">
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <table>
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Status</th>
            <th className="num">Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.customer}</td>
              <td>
                <span className={`status ${o.status}`}>{o.status}</span>
              </td>
              <td className="num">{o.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
