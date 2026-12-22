import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { Orders } from './Orders';
import { useOrders } from './useOrders';
import { useOrdersBefore } from './useOrders.before';

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
const statuses = () => screen.getAllByRole('row').slice(1).map((r) => r.querySelector('.status')!.textContent);

/** Picks "Overdue" while the slower "All" request is still running. */
async function pickOverdueQuickly() {
  await wait(100);
  fireEvent.click(screen.getByRole('button', { name: 'Overdue' }));
  await wait(2000);
}

it('reproduces the bug: "Overdue" is selected but all orders are shown', async () => {
  render(<Orders useData={useOrdersBefore} />);
  await pickOverdueQuickly();
  expect(screen.getByRole('button', { name: 'Overdue' }).getAttribute('aria-pressed')).toBe('true');
  expect(statuses()).toHaveLength(5);
});

it('fixed: only overdue orders are shown', async () => {
  render(<Orders useData={useOrders} />);
  await pickOverdueQuickly();
  expect(statuses()).toEqual(['Overdue', 'Overdue']);
});

it('fixed: going back to "All" still shows every order', async () => {
  render(<Orders useData={useOrders} />);
  await pickOverdueQuickly();
  fireEvent.click(screen.getByRole('button', { name: 'All' }));
  await wait(2000);
  expect(statuses()).toHaveLength(5);
});
