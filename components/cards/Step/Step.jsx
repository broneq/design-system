import React from 'react';
import { CheckList } from '../../core/CheckList/CheckList.jsx';
export function Step({ number, title, description, points = [], current = false }) {
  return (
    <li className={'bn-step' + (current ? ' current' : '')} aria-current={current ? 'step' : undefined}>
      <p className="num">{String(number).padStart(2, '0')}</p>
      <h3 className="title">{title}</h3>
      <div className="body">
        {description && <p>{description}</p>}
        {points.length > 0 && <CheckList items={points} />}
      </div>
    </li>
  );
}
export function Steps({ columns = 3, children }) {
  return <ol className={'bn-steps bn-cols bn-cols--' + columns}>{children}</ol>;
}
