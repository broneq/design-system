import React from 'react';
export function Message({ tone = 'info', title, children, className }) {
  return (
    <div className={['bn-message', tone !== 'info' && 'bn-message--' + tone, className].filter(Boolean).join(' ')} role={tone === 'error' ? 'alert' : 'status'}>
      {title && <p className="title">{title}</p>}
      {children && <div className="text">{children}</div>}
    </div>
  );
}
