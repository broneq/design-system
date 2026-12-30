import React from 'react';
export function CheckList({ items, highlight, className }) {
  return <ul className={['list-check', className].filter(Boolean).join(' ')}>{items.map((it, i) => <li key={i} className={i === highlight ? 'on' : undefined}>{it}</li>)}</ul>;
}
