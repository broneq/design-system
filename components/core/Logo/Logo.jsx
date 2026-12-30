import React from 'react';
export function Logo({ href = '/', label = 'Broniszewski, strona główna', white = false, onClick }) {
  return <a className={'bn-logo' + (white ? ' bn-logo--white' : '')} href={href} aria-label={label} onClick={onClick}>Broniszewski<span className="dot">.</span></a>;
}
