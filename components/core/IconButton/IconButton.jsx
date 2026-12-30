import React from 'react';
const PATHS = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM15.4 15.4L20 20',
  download: 'M12 4v11M7 10.5l5 5l5-5M5 20h14',
  external: 'M8 6h10v10M18 6L6 18',
};
export function IconButton({ icon, label, href, className, ...rest }) {
  const cls = ['bn-icon-btn', className].filter(Boolean).join(' ');
  const svg = <svg viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[icon]} /></svg>;
  return href
    ? <a {...rest} className={cls} href={href} aria-label={label} title={label}>{svg}</a>
    : <button type="button" {...rest} className={cls} aria-label={label} title={label}>{svg}</button>;
}
