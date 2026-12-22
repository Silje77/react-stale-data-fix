import { useEffect, useState } from 'react';
import { fetchOrders, type Filter, type Order } from './api';

/** The bug: whichever request finishes last wins, even if the user has already picked another filter. */
export function useOrdersBefore(filter: Filter) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetchOrders(filter).then((rows) => setOrders(rows));
  }, [filter]);

  return orders;
}
