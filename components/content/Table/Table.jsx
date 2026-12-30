import React from 'react';
export function Table({ caption, columns, rows, highlight }) {
  const cols = columns.map((c) => (typeof c === 'string' ? { label: c } : c));
  const cls = (i) => (cols[i].numeric ? 'num' : undefined);
  return (
    <div className="bn-table" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption className="bn-sr-only">{caption}</caption>
        <thead><tr>{cols.map((c, i) => <th key={i} scope="col" className={cls(i)}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className={r === highlight ? 'on' : undefined}>
              {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i} className={cls(i)}>{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
