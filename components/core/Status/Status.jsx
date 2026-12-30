import React from 'react';
export function Status({ children, className }) {
  return <span className={['bn-status', className].filter(Boolean).join(' ')}><i aria-hidden="true"></i>{children}</span>;
}
