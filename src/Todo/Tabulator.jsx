import React, { useEffect, useMemo, useRef, useState } from 'react';

const STATUS_CLASS = {
  Vaulted: 'status-vaulted',
  Listed: 'status-listed',
  Grading: 'status-grading',
  Watching: 'status-watching',
};

export const cards = [
  { id: 1, player: 'Victor Wembanyama', title: '2023 Prizm Silver Rookie', grade: 'PSA 10', value: 1825, date: '2026-06-01', status: 'Vaulted', image: 'VW' },
  { id: 2, player: 'Michael Jordan', title: '1986 Fleer Rookie Reprint', grade: 'PSA 9', value: 1340, date: '2026-05-29', status: 'Listed', image: 'MJ' },
  { id: 3, player: 'LeBron James', title: '2003 Topps Chrome Rookie', grade: 'BGS 9.5', value: 4125, date: '2026-05-28', status: 'Vaulted', image: 'LJ' },
  { id: 4, player: 'Stephen Curry', title: '2009 Topps Rookie', grade: 'PSA 10', value: 2780, date: '2026-05-27', status: 'Grading', image: 'SC' },
  { id: 5, player: 'Luka Doncic', title: '2018 Optic Holo Rookie', grade: 'PSA 10', value: 980, date: '2026-05-26', status: 'Listed', image: 'LD' },
  { id: 6, player: 'Kobe Bryant', title: '1996 Chrome Rookie', grade: 'PSA 9', value: 2360, date: '2026-05-25', status: 'Vaulted', image: 'KB' },
  { id: 7, player: 'Anthony Edwards', title: '2020 Prizm Blue Ice', grade: 'SGC 10', value: 640, date: '2026-05-23', status: 'Watching', image: 'AE' },
  { id: 8, player: 'Jayson Tatum', title: '2017 Select Courtside', grade: 'PSA 10', value: 720, date: '2026-05-22', status: 'Listed', image: 'JT' },
  { id: 9, player: 'Kevin Durant', title: '2007 Topps Chrome Rookie', grade: 'PSA 9', value: 1150, date: '2026-05-20', status: 'Vaulted', image: 'KD' },
  { id: 10, player: 'Shaquille ONeal', title: '1992 Ultra Rookie', grade: 'PSA 10', value: 515, date: '2026-05-19', status: 'Grading', image: 'SO' },
  { id: 11, player: 'Giannis Antetokounmpo', title: '2013 Prizm Rookie', grade: 'BGS 9', value: 1450, date: '2026-05-18', status: 'Vaulted', image: 'GA' },
  { id: 12, player: 'Nikola Jokic', title: '2015 Prizm Silver Rookie', grade: 'PSA 10', value: 1680, date: '2026-05-16', status: 'Listed', image: 'NJ' },
  { id: 13, player: 'Ja Morant', title: '2019 Mosaic Genesis', grade: 'PSA 9', value: 420, date: '2026-05-15', status: 'Watching', image: 'JM' },
  { id: 14, player: 'Caitlin Clark', title: '2024 Panini Instant Debut', grade: 'Raw', value: 210, date: '2026-05-14', status: 'Listed', image: 'CC' },
  { id: 15, player: 'Tim Duncan', title: '1997 Topps Chrome Rookie', grade: 'PSA 9', value: 680, date: '2026-05-13', status: 'Vaulted', image: 'TD' },
  { id: 16, player: 'Allen Iverson', title: '1996 Finest Rookie', grade: 'PSA 10', value: 760, date: '2026-05-12', status: 'Grading', image: 'AI' },
  { id: 17, player: 'Dwyane Wade', title: '2003 Bowman Chrome Rookie', grade: 'PSA 10', value: 590, date: '2026-05-11', status: 'Listed', image: 'DW' },
  { id: 18, player: 'Dirk Nowitzki', title: '1998 Topps Chrome Rookie', grade: 'BGS 9.5', value: 870, date: '2026-05-10', status: 'Vaulted', image: 'DN' },
  { id: 19, player: 'Shai Gilgeous-Alexander', title: '2018 Prizm Silver Rookie', grade: 'PSA 10', value: 1210, date: '2026-05-09', status: 'Listed', image: 'SG' },
  { id: 20, player: 'Paolo Banchero', title: '2022 Prizm Gold /10', grade: 'Raw', value: 1380, date: '2026-05-08', status: 'Watching', image: 'PB' },
  { id: 21, player: 'Larry Bird', title: '1980 Topps Scoring Leader', grade: 'PSA 8', value: 1540, date: '2026-05-07', status: 'Vaulted', image: 'LB' },
  { id: 22, player: 'Magic Johnson', title: '1980 Topps Rookie Panel', grade: 'PSA 8', value: 1495, date: '2026-05-06', status: 'Vaulted', image: 'MG' },
  { id: 23, player: 'Kawhi Leonard', title: '2012 Prizm Rookie', grade: 'PSA 10', value: 610, date: '2026-05-05', status: 'Listed', image: 'KL' },
  { id: 24, player: 'Devin Booker', title: '2015 Optic Holo Rookie', grade: 'BGS 9.5', value: 530, date: '2026-05-04', status: 'Watching', image: 'DB' },
  { id: 25, player: 'Zion Williamson', title: '2019 Prizm Variation', grade: 'PSA 10', value: 455, date: '2026-05-03', status: 'Listed', image: 'ZW' },
  { id: 26, player: 'Trae Young', title: '2018 Select Courtside', grade: 'PSA 10', value: 390, date: '2026-05-02', status: 'Grading', image: 'TY' },
  { id: 27, player: 'Hakeem Olajuwon', title: '1986 Fleer Rookie', grade: 'PSA 8', value: 1120, date: '2026-05-01', status: 'Vaulted', image: 'HO' },
  { id: 28, player: 'Jalen Brunson', title: '2018 Contenders Auto', grade: 'BGS 9', value: 485, date: '2026-04-30', status: 'Listed', image: 'JB' },
  { id: 29, player: 'Derrick Rose', title: '2008 Topps Chrome Rookie', grade: 'PSA 10', value: 745, date: '2026-04-29', status: 'Watching', image: 'DR' },
  { id: 30, player: 'Chris Paul', title: '2005 Topps Chrome Rookie', grade: 'PSA 10', value: 505, date: '2026-04-28', status: 'Vaulted', image: 'CP' },
  { id: 31, player: 'Damian Lillard', title: '2012 Prizm Silver Rookie', grade: 'PSA 10', value: 650, date: '2026-04-27', status: 'Listed', image: 'DL' },
  { id: 32, player: 'Scoot Henderson', title: '2023 Select Zebra Rookie', grade: 'Raw', value: 330, date: '2026-04-26', status: 'Watching', image: 'SH' },
  { id: 33, player: 'Jamal Murray', title: '2016 Optic Holo Rookie', grade: 'PSA 10', value: 360, date: '2026-04-25', status: 'Grading', image: 'JM' },
  { id: 34, player: 'Jimmy Butler', title: '2012 Prizm Rookie', grade: 'PSA 9', value: 280, date: '2026-04-24', status: 'Listed', image: 'BU' },
  { id: 35, player: 'Yao Ming', title: '2002 Topps Chrome Rookie', grade: 'BGS 9.5', value: 920, date: '2026-04-23', status: 'Vaulted', image: 'YM' },
  { id: 36, player: 'LaMelo Ball', title: '2020 Prizm Silver Rookie', grade: 'PSA 10', value: 450, date: '2026-04-22', status: 'Watching', image: 'MB' },
  { id: 37, player: 'Vince Carter', title: '1998 Finest Rookie', grade: 'PSA 10', value: 540, date: '2026-04-21', status: 'Listed', image: 'VC' },
  { id: 38, player: 'Paul Pierce', title: '1998 Topps Chrome Refractor', grade: 'PSA 9', value: 470, date: '2026-04-20', status: 'Vaulted', image: 'PP' },
  { id: 39, player: 'Tyrese Haliburton', title: '2020 Optic Choice Rookie', grade: 'PSA 10', value: 515, date: '2026-04-19', status: 'Grading', image: 'TH' },
  { id: 40, player: 'Brandon Miller', title: '2023 Prizm Blue Rookie', grade: 'Raw', value: 265, date: '2026-04-18', status: 'Listed', image: 'BM' },
];

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function createCardColumns() {
  return [
    {
      title: 'Image',
      field: 'image',
      headerSort: false,
      width: 92,
      hozAlign: 'center',
      formatter: (cell) => `<span class="card-avatar">${cell.getValue()}</span>`,
    },
    {
      title: 'Title',
      field: 'title',
      minWidth: 260,
      formatter: (cell) => {
        const row = cell.getRow().getData();
        return `<strong>${cell.getValue()}</strong><span class="player-name">${row.player}</span>`;
      },
    },
    {
      title: 'Grade',
      field: 'grade',
      sorter: 'string',
      width: 130,
      formatter: (cell) => `<span class="grade-badge">${cell.getValue()}</span>`,
    },
    {
      title: 'Value',
      field: 'value',
      sorter: 'number',
      width: 130,
      formatter: (cell) => currency.format(cell.getValue()),
    },
    {
      title: 'Date',
      field: 'date',
      sorter: 'date',
      width: 145,
    },
    {
      title: 'Status',
      field: 'status',
      width: 130,
      formatter: (cell) => {
        const value = cell.getValue();
        return `<span class="status-tag ${STATUS_CLASS[value] || ''}">${value}</span>`;
      },
    },
  ];
}

export function filterCardsByPlayer(cardRows, query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return cardRows;
  }

  return cardRows.filter((card) => card.player.toLowerCase().includes(normalizedQuery));
}

export default function Tabulator() {
  const tableRef = useRef(null);
  const tableInstance = useRef(null);
  const [query, setQuery] = useState('');

  const visibleCards = useMemo(() => {
    return filterCardsByPlayer(cards, query);
  }, [query]);

  const metrics = useMemo(() => {
    const totalValue = visibleCards.reduce((sum, card) => sum + card.value, 0);
    const listedCount = visibleCards.filter((card) => card.status === 'Listed').length;
    const topCard = [...visibleCards].sort((a, b) => b.value - a.value)[0];

    return {
      totalValue,
      listedCount,
      topCard: topCard ? topCard.player : 'No matches',
    };
  }, [visibleCards]);

  useEffect(() => {
    if (!tableRef.current || !window.Tabulator) {
      return undefined;
    }

    tableInstance.current = new window.Tabulator(tableRef.current, {
      data: cards,
      layout: 'fitColumns',
      responsiveLayout: 'collapse',
      pagination: 'local',
      paginationSize: 20,
      initialSort: [{ column: 'date', dir: 'desc' }],
      columns: createCardColumns(),
    });

    return () => {
      tableInstance.current?.destroy();
      tableInstance.current = null;
    };
  }, []);

  useEffect(() => {
    const table = tableInstance.current;
    if (!table) {
      return;
    }

    const normalizedQuery = query.trim();
    if (!normalizedQuery) {
      table.clearFilter(true);
      return;
    }

    table.setFilter('player', 'like', normalizedQuery);
  }, [query]);

  const exportVisibleRows = () => {
    if (tableInstance.current) {
      tableInstance.current.download('csv', 'cards-tabulator-inventory.csv', { bom: true }, 'active');
      return;
    }

    const header = ['Player', 'Title', 'Grade', 'Value', 'Date', 'Status'];
    const rows = visibleCards.map((card) => [card.player, card.title, card.grade, card.value, card.date, card.status]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'cards-tabulator-inventory.csv';
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <main className="cards-dashboard">
      <section className="dashboard-hero" aria-labelledby="cards-heading">
        <div>
          <p className="eyebrow">C.A.R.D.S. Pro Dashboard</p>
          <h1 id="cards-heading">Sports Card Inventory</h1>
          <p className="hero-copy">
            A focused Tabulator sprint for NBA card data with sortable value, grade, and date columns.
          </p>
        </div>
        <button className="export-button" type="button" onClick={exportVisibleRows}>
          Export CSV
        </button>
      </section>

      <section className="metric-grid" aria-label="Inventory metrics">
        <article>
          <span>Visible value</span>
          <strong>{currency.format(metrics.totalValue)}</strong>
        </article>
        <article>
          <span>Listed cards</span>
          <strong>{metrics.listedCount}</strong>
        </article>
        <article>
          <span>Top player</span>
          <strong>{metrics.topCard}</strong>
        </article>
      </section>

      <section className="table-shell">
        <div className="table-toolbar">
          <label htmlFor="player-search">Search player</label>
          <input
            id="player-search"
            type="search"
            placeholder="Try Jordan, Curry, Wembanyama..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <span>{visibleCards.length} cards</span>
        </div>

        <div ref={tableRef} className="tabulator-mount" data-testid="tabulator-mount" />

        <table className="fallback-table" aria-label="C.A.R.D.S. fallback inventory">
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Grade</th>
              <th>Value</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleCards.map((card) => (
              <tr key={card.id}>
                <td>
                  <span className="card-avatar">{card.image}</span>
                </td>
                <td>
                  <strong>{card.title}</strong>
                  <span className="player-name">{card.player}</span>
                </td>
                <td>
                  <span className="grade-badge">{card.grade}</span>
                </td>
                <td>{currency.format(card.value)}</td>
                <td>{card.date}</td>
                <td>
                  <span className={`status-tag ${STATUS_CLASS[card.status] || ''}`}>{card.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
