import React from 'react';
export function PullQuote({ quote, author, role }) {
  return (
    <figure className="bn-pull-quote">
      <blockquote><p>„{quote}”</p></blockquote>
      {(author || role) && <figcaption><span className="bn-blocks" aria-hidden="true"></span><span className="who">{author && <span className="author">{author}</span>}{role && <span className="role">{role}</span>}</span></figcaption>}
    </figure>
  );
}
