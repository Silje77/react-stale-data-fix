import { useEffect, useState } from 'react';
import { fetchOrders, type Filter, type Order } from './api';

/** The fix: when the filter changes, answers to older requests are ignored. */
export function useOrders(filter: Filter) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    let current = true;
    fetchOrders(filter).then((rows) => {
      if (current) setOrders(rows);
    });
    return () => {
      current = false;
    };
  }, [filter]);

  return orders;
}
