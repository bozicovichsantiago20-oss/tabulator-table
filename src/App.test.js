import { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { cards, createCardColumns, filterCardsByPlayer } from './Todo/Tabulator';

function renderApp() {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);

  act(() => {
    root.render(<App />);
  });

  return { container, root };
}

afterEach(() => {
  document.body.innerHTML = '';
});

test('renders the C.A.R.D.S. dashboard with the requested table scope', () => {
  const { container, root } = renderApp();

  expect(container.textContent).toContain('Sports Card Inventory');
  expect(container.textContent).toContain('40 cards');
  expect(container.textContent).toContain('Victor Wembanyama');
  expect(container.querySelector('#player-search')).not.toBeNull();
  expect(container.querySelector('[data-testid="tabulator-mount"]')).not.toBeNull();

  act(() => root.unmount());
});

test('filters card rows by player name', () => {
  const matches = filterCardsByPlayer(cards, 'Curry');

  expect(matches).toHaveLength(1);
  expect(matches[0].player).toBe('Stephen Curry');
});

test('defines sortable Tabulator columns for value, grade, and date', () => {
  const fields = createCardColumns().map((column) => ({
    title: column.title,
    field: column.field,
    sorter: column.sorter,
  }));

  expect(cards).toHaveLength(40);
  expect(fields).toEqual([
    { title: 'Image', field: 'image', sorter: undefined },
    { title: 'Title', field: 'title', sorter: undefined },
    { title: 'Grade', field: 'grade', sorter: 'string' },
    { title: 'Value', field: 'value', sorter: 'number' },
    { title: 'Date', field: 'date', sorter: 'date' },
    { title: 'Status', field: 'status', sorter: undefined },
  ]);
});
