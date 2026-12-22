import { createRoot } from 'react-dom/client';
import { Orders } from './Orders';
import { useOrders } from './useOrders';
import { useOrdersBefore } from './useOrders.before';
import './styles.css';

// Open /?version=before to see the bug.
const before = new URLSearchParams(location.search).get('version') === 'before';
createRoot(document.getElementById('root')!).render(<Orders useData={before ? useOrdersBefore : useOrders} />);
