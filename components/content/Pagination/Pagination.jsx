import React from 'react';
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
// Page numbers around the current one, always with the first and the last; null marks a gap.
// `edge` is how many numbers stay together at either end, `around` how many neighbours the current page keeps.
function pages(current, total, edge, around) {
  if (total <= edge + 2) return range(1, total);
  if (current <= edge - around) return [...range(1, edge), null, total];
  if (current > total - edge + around) return [1, null, ...range(total - edge + 1, total)];
  return [1, null, ...range(current - around, current + around), null, total];
}
export function Pagination({ current = 1, total = 1, onChange, prevLabel = 'Poprzednia', nextLabel = 'Następna' }) {
  if (total <= 1) return null;
  const go = (n) => onChange && onChange(n);
  const list = (variant, items) => (
    <ul className={'page-list page-list--' + variant}>
      {items.map((n, i) => n === null
        ? <li key={'gap' + i} className="gap" aria-hidden="true">…</li>
        : <li key={n}><button type="button" className="page-num" aria-label={'Strona ' + n} aria-current={n === current ? 'page' : undefined} onClick={() => go(n)}>{n}</button></li>)}
    </ul>
  );
  return (
    <nav className="bn-pagination" aria-label="Paginacja">
      <button type="button" className={'nav-link' + (current > 1 ? '' : ' is-off')} aria-label={prevLabel + ' strona'} onClick={() => go(current - 1)}><span className="arr" aria-hidden="true">←</span><span className="txt">{prevLabel}</span></button>
      {list('full', pages(current, total, 5, 1))}
      {list('compact', pages(current, total, 3, 0))}
      <button type="button" className={'nav-link' + (current < total ? '' : ' is-off')} aria-label={nextLabel + ' strona'} onClick={() => go(current + 1)}><span className="txt">{nextLabel}</span><span className="arr" aria-hidden="true">→</span></button>
    </nav>
  );
}
