/* @ds-bundle: {"format":4,"namespace":"BroniszewskiDesignSystem_db82bc","components":[{"name":"CaseStudyCard","sourcePath":"components/cards/CaseStudyCard/CaseStudyCard.jsx"},{"name":"CooperationCard","sourcePath":"components/cards/CooperationCard/CooperationCard.jsx"},{"name":"Step","sourcePath":"components/cards/Step/Step.jsx"},{"name":"Steps","sourcePath":"components/cards/Step/Step.jsx"},{"name":"ArticleHeader","sourcePath":"components/content/ArticleHeader/ArticleHeader.jsx"},{"name":"ArticleImage","sourcePath":"components/content/ArticleImage/ArticleImage.jsx"},{"name":"ArticleLayout","sourcePath":"components/content/ArticleLayout/ArticleLayout.jsx"},{"name":"ArticleToc","sourcePath":"components/content/ArticleToc/ArticleToc.jsx"},{"name":"ChallengeBlock","sourcePath":"components/content/ChallengeBlock/ChallengeBlock.jsx"},{"name":"Faq","sourcePath":"components/content/Faq/Faq.jsx"},{"name":"Pagination","sourcePath":"components/content/Pagination/Pagination.jsx"},{"name":"PullQuote","sourcePath":"components/content/PullQuote/PullQuote.jsx"},{"name":"Table","sourcePath":"components/content/Table/Table.jsx"},{"name":"TimelineItem","sourcePath":"components/content/TimelineItem/TimelineItem.jsx"},{"name":"Timeline","sourcePath":"components/content/TimelineItem/TimelineItem.jsx"},{"name":"Button","sourcePath":"components/core/Button/Button.jsx"},{"name":"CheckList","sourcePath":"components/core/CheckList/CheckList.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow/Eyebrow.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton/IconButton.jsx"},{"name":"Logo","sourcePath":"components/core/Logo/Logo.jsx"},{"name":"Message","sourcePath":"components/core/Message/Message.jsx"},{"name":"PageHeader","sourcePath":"components/core/PageHeader/PageHeader.jsx"},{"name":"SectionHeader","sourcePath":"components/core/SectionHeader/SectionHeader.jsx"},{"name":"Segments","sourcePath":"components/core/Segments/Segments.jsx"},{"name":"Counter","sourcePath":"components/core/Segments/Segments.jsx"},{"name":"Stat","sourcePath":"components/core/Stat/Stat.jsx"},{"name":"Status","sourcePath":"components/core/Status/Status.jsx"},{"name":"Tag","sourcePath":"components/core/Tag/Tag.jsx"},{"name":"TagList","sourcePath":"components/core/Tag/Tag.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Choice/Choice.jsx"},{"name":"Radio","sourcePath":"components/forms/Choice/Choice.jsx"},{"name":"ChoiceGroup","sourcePath":"components/forms/Choice/Choice.jsx"},{"name":"ContactForm","sourcePath":"components/forms/ContactForm/ContactForm.jsx"},{"name":"Field","sourcePath":"components/forms/Field/Field.jsx"}],"sourceHashes":{"components/cards/CaseStudyCard/CaseStudyCard.jsx":"689ffca15512","components/cards/CooperationCard/CooperationCard.jsx":"8e86f50c5b6d","components/cards/Step/Step.jsx":"f5afe959e96f","components/content/ArticleHeader/ArticleHeader.jsx":"99ba36457b22","components/content/ArticleImage/ArticleImage.jsx":"1d36790ed362","components/content/ArticleLayout/ArticleLayout.jsx":"8d4dd2f9fa03","components/content/ArticleToc/ArticleToc.jsx":"2a3b50feaf7d","components/content/ChallengeBlock/ChallengeBlock.jsx":"5b7cce543d6a","components/content/Faq/Faq.jsx":"2f15dd3c3148","components/content/Pagination/Pagination.jsx":"561155dc79da","components/content/PullQuote/PullQuote.jsx":"045d07b35650","components/content/Table/Table.jsx":"451cbe8ce797","components/content/TimelineItem/TimelineItem.jsx":"1dc826ee1b5a","components/core/Button/Button.jsx":"bce11d69fe25","components/core/CheckList/CheckList.jsx":"a24d09a2ee1c","components/core/Eyebrow/Eyebrow.jsx":"bf13cb6c2035","components/core/IconButton/IconButton.jsx":"7c21d3103fe2","components/core/Logo/Logo.jsx":"63ecd859c8d9","components/core/Message/Message.jsx":"0b9c47772760","components/core/PageHeader/PageHeader.jsx":"7f4f1b74b502","components/core/SectionHeader/SectionHeader.jsx":"222ebbad7454","components/core/Segments/Segments.jsx":"7e21a0103b1e","components/core/Stat/Stat.jsx":"8355c3d12afe","components/core/Status/Status.jsx":"ea8fa2ef7e63","components/core/Tag/Tag.jsx":"93687b7bd5aa","components/forms/Choice/Choice.jsx":"d0e794cd04cf","components/forms/ContactForm/ContactForm.jsx":"70e581f7c34c","components/forms/Field/Field.jsx":"eb562a3bb3d2"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BroniszewskiDesignSystem_db82bc = window.BroniszewskiDesignSystem_db82bc || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/cards/CaseStudyCard/CaseStudyCard.jsx
try { (() => {
function CaseStudyCard({
  title,
  href = '#',
  excerpt,
  image,
  meta = [],
  featured = false,
  readMore = 'Zobacz case study',
  onClick
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    className: 'bn-case-card' + (featured ? ' bn-case-card--featured' : ''),
    onClick: onClick
  }, /*#__PURE__*/React.createElement("div", {
    className: "media"
  }, image && /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    loading: featured ? undefined : 'lazy'
  })), meta.length > 0 && /*#__PURE__*/React.createElement("ul", {
    className: "meta"
  }, meta.map(m => /*#__PURE__*/React.createElement("li", {
    key: m
  }, m))), /*#__PURE__*/React.createElement("h3", {
    className: "title"
  }, title), excerpt && /*#__PURE__*/React.createElement("p", {
    className: "excerpt"
  }, excerpt), /*#__PURE__*/React.createElement("span", {
    className: "read-more"
  }, readMore, " ", /*#__PURE__*/React.createElement("span", {
    className: "arrow",
    "aria-hidden": "true"
  }, "\u2192")));
}
Object.assign(__ds_scope, { CaseStudyCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/CaseStudyCard/CaseStudyCard.jsx", error: String((e && e.message) || e) }); }

// components/content/ArticleImage/ArticleImage.jsx
try { (() => {
function ArticleImage({
  src,
  alt,
  caption
}) {
  return /*#__PURE__*/React.createElement("figure", {
    className: "bn-article-image"
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    loading: "lazy"
  }), caption && /*#__PURE__*/React.createElement("figcaption", null, caption));
}
Object.assign(__ds_scope, { ArticleImage });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ArticleImage/ArticleImage.jsx", error: String((e && e.message) || e) }); }

// components/content/ArticleToc/ArticleToc.jsx
try { (() => {
// Marks the last chapter whose heading has reached the upper third of the viewport,
// so a chapter counts as current as soon as it is the one being read, not only once its heading hits the header.
function useCurrent(ids) {
  const [current, setCurrent] = React.useState(ids[0]);
  React.useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let next = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) next = id;
      }
      setCurrent(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids.join('|')]);
  return current;
}
function ArticleToc({
  items = [],
  title = 'Spis treści',
  collapsible = false
}) {
  const current = useCurrent(items.map(it => it.id));
  const details = React.useRef(null);
  const list = /*#__PURE__*/React.createElement("ol", null, items.map((it, i) => /*#__PURE__*/React.createElement("li", {
    key: it.id
  }, /*#__PURE__*/React.createElement("a", {
    href: '#' + it.id,
    "aria-current": it.id === current ? 'true' : undefined,
    onClick: e => {
      const el = document.getElementById(it.id);
      if (!el) return;
      e.preventDefault();
      if (details.current) details.current.open = false;
      el.scrollIntoView();
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "num",
    "aria-hidden": "true"
  }, String(i + 1).padStart(2, '0')), it.label))));
  if (collapsible) {
    return /*#__PURE__*/React.createElement("nav", {
      className: "bn-toc bn-toc--collapsible",
      "aria-label": title
    }, /*#__PURE__*/React.createElement("details", {
      ref: details
    }, /*#__PURE__*/React.createElement("summary", {
      className: "head"
    }, title, /*#__PURE__*/React.createElement("span", {
      className: "count"
    }, String(items.length).padStart(2, '0'))), list));
  }
  return /*#__PURE__*/React.createElement("nav", {
    className: "bn-toc",
    "aria-label": title
  }, /*#__PURE__*/React.createElement("p", {
    className: "head"
  }, title), list);
}
Object.assign(__ds_scope, { ArticleToc });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ArticleToc/ArticleToc.jsx", error: String((e && e.message) || e) }); }

// components/content/ArticleLayout/ArticleLayout.jsx
try { (() => {
function ArticleLayout({
  toc,
  tocTitle,
  children
}) {
  const article = /*#__PURE__*/React.createElement("article", {
    className: "bn-article"
  }, children);
  if (!toc || !toc.length) return article;
  return /*#__PURE__*/React.createElement("div", {
    className: "bn-article-grid"
  }, /*#__PURE__*/React.createElement(__ds_scope.ArticleToc, {
    items: toc,
    title: tocTitle
  }), /*#__PURE__*/React.createElement(__ds_scope.ArticleToc, {
    items: toc,
    title: tocTitle,
    collapsible: true
  }), article);
}
Object.assign(__ds_scope, { ArticleLayout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ArticleLayout/ArticleLayout.jsx", error: String((e && e.message) || e) }); }

// components/content/ChallengeBlock/ChallengeBlock.jsx
try { (() => {
function ChallengeBlock({
  label = 'Wyzwanie',
  title,
  problem,
  solution,
  result
}) {
  const rows = [['Problem', problem], ['Rozwiązanie', solution], ['Rezultat', result]].filter(([, v]) => v);
  return /*#__PURE__*/React.createElement("div", {
    className: "bn-challenge"
  }, /*#__PURE__*/React.createElement("p", {
    className: "label"
  }, label), title && /*#__PURE__*/React.createElement("h3", {
    className: "title"
  }, title), /*#__PURE__*/React.createElement("dl", null, rows.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    className: 'row' + (k === 'Rezultat' ? ' result' : '')
  }, /*#__PURE__*/React.createElement("dt", null, k), /*#__PURE__*/React.createElement("dd", null, v)))));
}
Object.assign(__ds_scope, { ChallengeBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ChallengeBlock/ChallengeBlock.jsx", error: String((e && e.message) || e) }); }

// components/content/Faq/Faq.jsx
try { (() => {
// Native <details>: works without JS, keyboard and screen-reader friendly, several answers can stay open.
function Faq({
  items = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "bn-faq"
  }, items.map(it => /*#__PURE__*/React.createElement("details", {
    key: it.q,
    className: "item"
  }, /*#__PURE__*/React.createElement("summary", {
    className: "q"
  }, it.q), /*#__PURE__*/React.createElement("div", {
    className: "a"
  }, /*#__PURE__*/React.createElement("p", null, it.a)))));
}
Object.assign(__ds_scope, { Faq });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Faq/Faq.jsx", error: String((e && e.message) || e) }); }

// components/content/Pagination/Pagination.jsx
try { (() => {
const range = (from, to) => Array.from({
  length: to - from + 1
}, (_, i) => from + i);
// Page numbers around the current one, always with the first and the last; null marks a gap.
// `edge` is how many numbers stay together at either end, `around` how many neighbours the current page keeps.
function pages(current, total, edge, around) {
  if (total <= edge + 2) return range(1, total);
  if (current <= edge - around) return [...range(1, edge), null, total];
  if (current > total - edge + around) return [1, null, ...range(total - edge + 1, total)];
  return [1, null, ...range(current - around, current + around), null, total];
}
function Pagination({
  current = 1,
  total = 1,
  onChange,
  prevLabel = 'Poprzednia',
  nextLabel = 'Następna'
}) {
  if (total <= 1) return null;
  const go = n => onChange && onChange(n);
  const list = (variant, items) => /*#__PURE__*/React.createElement("ul", {
    className: 'page-list page-list--' + variant
  }, items.map((n, i) => n === null ? /*#__PURE__*/React.createElement("li", {
    key: 'gap' + i,
    className: "gap",
    "aria-hidden": "true"
  }, "\u2026") : /*#__PURE__*/React.createElement("li", {
    key: n
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "page-num",
    "aria-label": 'Strona ' + n,
    "aria-current": n === current ? 'page' : undefined,
    onClick: () => go(n)
  }, n))));
  return /*#__PURE__*/React.createElement("nav", {
    className: "bn-pagination",
    "aria-label": "Paginacja"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: 'nav-link' + (current > 1 ? '' : ' is-off'),
    "aria-label": prevLabel + ' strona',
    onClick: () => go(current - 1)
  }, /*#__PURE__*/React.createElement("span", {
    className: "arr",
    "aria-hidden": "true"
  }, "\u2190"), /*#__PURE__*/React.createElement("span", {
    className: "txt"
  }, prevLabel)), list('full', pages(current, total, 5, 1)), list('compact', pages(current, total, 3, 0)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: 'nav-link' + (current < total ? '' : ' is-off'),
    "aria-label": nextLabel + ' strona',
    onClick: () => go(current + 1)
  }, /*#__PURE__*/React.createElement("span", {
    className: "txt"
  }, nextLabel), /*#__PURE__*/React.createElement("span", {
    className: "arr",
    "aria-hidden": "true"
  }, "\u2192")));
}
Object.assign(__ds_scope, { Pagination });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Pagination/Pagination.jsx", error: String((e && e.message) || e) }); }

// components/content/PullQuote/PullQuote.jsx
try { (() => {
function PullQuote({
  quote,
  author,
  role
}) {
  return /*#__PURE__*/React.createElement("figure", {
    className: "bn-pull-quote"
  }, /*#__PURE__*/React.createElement("blockquote", null, /*#__PURE__*/React.createElement("p", null, "\u201E", quote, "\u201D")), (author || role) && /*#__PURE__*/React.createElement("figcaption", null, /*#__PURE__*/React.createElement("span", {
    className: "bn-blocks",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "who"
  }, author && /*#__PURE__*/React.createElement("span", {
    className: "author"
  }, author), role && /*#__PURE__*/React.createElement("span", {
    className: "role"
  }, role))));
}
Object.assign(__ds_scope, { PullQuote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PullQuote/PullQuote.jsx", error: String((e && e.message) || e) }); }

// components/content/Table/Table.jsx
try { (() => {
function Table({
  caption,
  columns,
  rows,
  highlight
}) {
  const cols = columns.map(c => typeof c === 'string' ? {
    label: c
  } : c);
  const cls = i => cols[i].numeric ? 'num' : undefined;
  return /*#__PURE__*/React.createElement("div", {
    className: "bn-table",
    role: "region",
    "aria-label": caption,
    tabIndex: 0
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("caption", {
    className: "bn-sr-only"
  }, caption), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, cols.map((c, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    scope: "col",
    className: cls(i)
  }, c.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((row, r) => /*#__PURE__*/React.createElement("tr", {
    key: r,
    className: r === highlight ? 'on' : undefined
  }, row.map((cell, i) => i === 0 ? /*#__PURE__*/React.createElement("th", {
    key: i,
    scope: "row"
  }, cell) : /*#__PURE__*/React.createElement("td", {
    key: i,
    className: cls(i)
  }, cell)))))));
}
Object.assign(__ds_scope, { Table });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Table/Table.jsx", error: String((e && e.message) || e) }); }

// components/core/Button/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LEGACY = {
  outline: 'secondary',
  'white-outline': 'inverse'
};
function Button({
  variant = 'primary',
  size = 'md',
  arrow,
  as = 'a',
  href,
  type = 'button',
  target,
  rel,
  block,
  disabled,
  className,
  onClick,
  children,
  ...rest
}) {
  const v = LEGACY[variant] || variant;
  const cls = ['bn-btn', 'bn-btn--' + v, size === 'sm' && 'bn-btn--sm', block && 'bn-btn--block', className].filter(Boolean).join(' ');
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, children, arrow && /*#__PURE__*/React.createElement("span", {
    className: "arr",
    "aria-hidden": "true"
  }, arrow === true ? '→' : arrow));
  // A link cannot be disabled, so a disabled Button is always a <button>
  if (as === 'button' || disabled) return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: cls,
    disabled: disabled,
    onClick: onClick
  }, rest), inner);
  const relValue = target === '_blank' ? rel || 'noopener noreferrer' : rel;
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    className: cls,
    target: target,
    rel: relValue,
    onClick: onClick
  }, rest), inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/CheckList/CheckList.jsx
try { (() => {
function CheckList({
  items,
  highlight,
  className
}) {
  return /*#__PURE__*/React.createElement("ul", {
    className: ['list-check', className].filter(Boolean).join(' ')
  }, items.map((it, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: i === highlight ? 'on' : undefined
  }, it)));
}
Object.assign(__ds_scope, { CheckList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/CheckList/CheckList.jsx", error: String((e && e.message) || e) }); }

// components/cards/CooperationCard/CooperationCard.jsx
try { (() => {
function CooperationCard({
  title,
  duration,
  ideal,
  scope = [],
  featured = false,
  badge = 'Główna usługa',
  link,
  linkLabel = 'Szczegóły',
  onClick
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: 'bn-coop-card' + (featured ? ' bn-coop-card--featured' : '')
  }, /*#__PURE__*/React.createElement("p", {
    className: "duration"
  }, /*#__PURE__*/React.createElement("span", null, duration), featured && /*#__PURE__*/React.createElement("span", {
    className: "badge"
  }, badge)), /*#__PURE__*/React.createElement("h3", {
    className: "title"
  }, title), ideal && /*#__PURE__*/React.createElement("p", {
    className: "description"
  }, ideal), scope.length > 0 && /*#__PURE__*/React.createElement(__ds_scope.CheckList, {
    items: scope
  }), link && /*#__PURE__*/React.createElement("div", {
    className: "link"
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "link",
    href: link,
    onClick: onClick,
    arrow: true
  }, linkLabel)));
}
Object.assign(__ds_scope, { CooperationCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/CooperationCard/CooperationCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/Step/Step.jsx
try { (() => {
function Step({
  number,
  title,
  description,
  points = [],
  current = false
}) {
  return /*#__PURE__*/React.createElement("li", {
    className: 'bn-step' + (current ? ' current' : ''),
    "aria-current": current ? 'step' : undefined
  }, /*#__PURE__*/React.createElement("p", {
    className: "num"
  }, String(number).padStart(2, '0')), /*#__PURE__*/React.createElement("h3", {
    className: "title"
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "body"
  }, description && /*#__PURE__*/React.createElement("p", null, description), points.length > 0 && /*#__PURE__*/React.createElement(__ds_scope.CheckList, {
    items: points
  })));
}
function Steps({
  columns = 3,
  children
}) {
  return /*#__PURE__*/React.createElement("ol", {
    className: 'bn-steps bn-cols bn-cols--' + columns
  }, children);
}
Object.assign(__ds_scope, { Step, Steps });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/Step/Step.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  prefix,
  tone = 'muted',
  as = 'p',
  className
}) {
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, {
    className: ['bn-eyebrow', tone === 'accent' && 'bn-eyebrow--accent', className].filter(Boolean).join(' ')
  }, prefix === undefined ? /*#__PURE__*/React.createElement("span", {
    className: "bn-blocks",
    "aria-hidden": "true"
  }) : prefix && /*#__PURE__*/React.createElement("span", {
    className: "pre"
  }, prefix), /*#__PURE__*/React.createElement("span", null, children));
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/content/ArticleHeader/ArticleHeader.jsx
try { (() => {
const withDot = t => typeof t === 'string' && t.endsWith('.') ? /*#__PURE__*/React.createElement(React.Fragment, null, t.slice(0, -1), /*#__PURE__*/React.createElement("span", {
  className: "bn-dot"
}, ".")) : t;
function ArticleHeader({
  back,
  eyebrow,
  title,
  excerpt,
  meta = [],
  cover,
  coverAlt = ''
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: 'bn-article-header' + (cover ? ' bn-article-header--cover' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "top bn-dark bn-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container bn-article-grid"
  }, back && /*#__PURE__*/React.createElement("a", {
    className: "back",
    href: back.href,
    onClick: back.onClick
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2190"), back.label), /*#__PURE__*/React.createElement("div", {
    className: "main"
  }, eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, eyebrow), /*#__PURE__*/React.createElement("h1", {
    className: "title"
  }, withDot(title)), excerpt && /*#__PURE__*/React.createElement("p", {
    className: "excerpt"
  }, excerpt), meta.length > 0 && /*#__PURE__*/React.createElement("ul", {
    className: "meta"
  }, meta.map(m => /*#__PURE__*/React.createElement("li", {
    key: m
  }, m)))))), cover && /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("figure", {
    className: "cover"
  }, /*#__PURE__*/React.createElement("img", {
    src: cover,
    alt: coverAlt
  }))));
}
Object.assign(__ds_scope, { ArticleHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ArticleHeader/ArticleHeader.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const PATHS = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM15.4 15.4L20 20',
  download: 'M12 4v11M7 10.5l5 5l5-5M5 20h14',
  external: 'M8 6h10v10M18 6L6 18'
};
function IconButton({
  icon,
  label,
  href,
  className,
  ...rest
}) {
  const cls = ['bn-icon-btn', className].filter(Boolean).join(' ');
  const svg = /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: PATHS[icon]
  }));
  return href ? /*#__PURE__*/React.createElement("a", _extends({}, rest, {
    className: cls,
    href: href,
    "aria-label": label,
    title: label
  }), svg) : /*#__PURE__*/React.createElement("button", _extends({
    type: "button"
  }, rest, {
    className: cls,
    "aria-label": label,
    title: label
  }), svg);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo/Logo.jsx
try { (() => {
function Logo({
  href = '/',
  label = 'Broniszewski, strona główna',
  white = false,
  onClick
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: 'bn-logo' + (white ? ' bn-logo--white' : ''),
    href: href,
    "aria-label": label,
    onClick: onClick
  }, "Broniszewski", /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }, "."));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Message/Message.jsx
try { (() => {
function Message({
  tone = 'info',
  title,
  children,
  className
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: ['bn-message', tone !== 'info' && 'bn-message--' + tone, className].filter(Boolean).join(' '),
    role: tone === 'error' ? 'alert' : 'status'
  }, title && /*#__PURE__*/React.createElement("p", {
    className: "title"
  }, title), children && /*#__PURE__*/React.createElement("div", {
    className: "text"
  }, children));
}
Object.assign(__ds_scope, { Message });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Message/Message.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeader/SectionHeader.jsx
try { (() => {
const withDot = t => typeof t === 'string' && t.endsWith('.') ? /*#__PURE__*/React.createElement(React.Fragment, null, t.slice(0, -1), /*#__PURE__*/React.createElement("span", {
  className: "bn-dot"
}, ".")) : t;
function SectionHeader({
  eyebrow,
  eyebrowPrefix,
  title,
  titleMuted,
  subtitle,
  as = 'h2',
  align = 'left'
}) {
  const Tag = as;
  return /*#__PURE__*/React.createElement("header", {
    className: 'bn-section-header ' + align
  }, eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    prefix: eyebrowPrefix
  }, eyebrow), /*#__PURE__*/React.createElement(Tag, {
    className: "title"
  }, withDot(title), titleMuted && /*#__PURE__*/React.createElement("span", {
    className: "muted"
  }, titleMuted)), subtitle && /*#__PURE__*/React.createElement("p", {
    className: "subtitle"
  }, subtitle));
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeader/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/core/Segments/Segments.jsx
try { (() => {
function Segments({
  count,
  current = 0,
  done,
  labels,
  label = 'Postęp',
  stepPrefix = 'Krok',
  className,
  style
}) {
  const n = count || (labels ? labels.length : 4);
  const doneUntil = done == null ? current : done;
  const position = `${stepPrefix} ${current + 1} z ${n}`;
  const name = labels && labels[current];
  return /*#__PURE__*/React.createElement("div", {
    className: ['bn-progress', className].filter(Boolean).join(' '),
    style: style,
    role: "progressbar",
    "aria-label": label,
    "aria-valuemin": 1,
    "aria-valuemax": n,
    "aria-valuenow": current + 1,
    "aria-valuetext": name ? position + ': ' + name : position
  }, /*#__PURE__*/React.createElement("div", {
    className: "bn-segments"
  }, Array.from({
    length: n
  }, (_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: i === current ? 'current' : i < doneUntil ? 'done' : ''
  }, /*#__PURE__*/React.createElement("span", {
    className: "bar"
  }), labels && labels[i] && /*#__PURE__*/React.createElement("span", {
    className: "lbl"
  }, labels[i])))), name && /*#__PURE__*/React.createElement("p", {
    className: "now"
  }, position, ": ", /*#__PURE__*/React.createElement("b", null, name)));
}
function Counter({
  current = 1,
  total = 1,
  className
}) {
  const p = x => String(x).padStart(2, '0');
  return /*#__PURE__*/React.createElement("span", {
    className: ['bn-counter', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("b", null, p(current)), " / ", p(total));
}
Object.assign(__ds_scope, { Segments, Counter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Segments/Segments.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat/Stat.jsx
try { (() => {
function Stat({
  value,
  label,
  note
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "bn-stat"
  }, /*#__PURE__*/React.createElement("p", {
    className: "value"
  }, value), /*#__PURE__*/React.createElement("p", {
    className: "label"
  }, label), note && /*#__PURE__*/React.createElement("p", {
    className: "note"
  }, note));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat/Stat.jsx", error: String((e && e.message) || e) }); }

// components/core/Status/Status.jsx
try { (() => {
function Status({
  children,
  className
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: ['bn-status', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("i", {
    "aria-hidden": "true"
  }), children);
}
Object.assign(__ds_scope, { Status });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Status/Status.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag/Tag.jsx
try { (() => {
function Tag({
  children,
  variant = 'outline',
  className
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: ['bn-tag', variant !== 'outline' && 'bn-tag--' + variant, className].filter(Boolean).join(' ')
  }, children);
}
function TagList({
  items = [],
  variant
}) {
  return /*#__PURE__*/React.createElement("ul", {
    className: "bn-tag-list"
  }, items.map(t => /*#__PURE__*/React.createElement("li", {
    key: t
  }, /*#__PURE__*/React.createElement(Tag, {
    variant: variant
  }, t))));
}
Object.assign(__ds_scope, { Tag, TagList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/TimelineItem/TimelineItem.jsx
try { (() => {
function TimelineItem({
  label,
  step,
  stepPrefix = 'Krok',
  title,
  meta,
  description,
  items,
  status,
  current
}) {
  const lbl = label || (step != null ? stepPrefix + ' ' + String(step).padStart(2, '0') : '');
  return /*#__PURE__*/React.createElement("li", {
    className: 'bn-timeline-item' + (current ? ' current' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "label"
  }, lbl), /*#__PURE__*/React.createElement("div", {
    className: "head"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "title"
  }, title), meta && /*#__PURE__*/React.createElement("div", {
    className: "meta"
  }, meta)), /*#__PURE__*/React.createElement("div", {
    className: "desc"
  }, description && /*#__PURE__*/React.createElement("p", null, description), items && items.length > 0 && /*#__PURE__*/React.createElement("ul", {
    className: "list-check",
    style: {
      marginTop: description ? 12 : 0
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, it)))), status && /*#__PURE__*/React.createElement("div", {
    className: "status"
  }, /*#__PURE__*/React.createElement("span", {
    className: 'bn-tag' + (current ? ' now' : '')
  }, status)));
}
function Timeline({
  children
}) {
  return /*#__PURE__*/React.createElement("ol", {
    className: "bn-timeline"
  }, children);
}
Object.assign(__ds_scope, { TimelineItem, Timeline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/TimelineItem/TimelineItem.jsx", error: String((e && e.message) || e) }); }

// components/core/PageHeader/PageHeader.jsx
try { (() => {
const withDot = t => typeof t === 'string' && t.endsWith('.') ? /*#__PURE__*/React.createElement(React.Fragment, null, t.slice(0, -1), /*#__PURE__*/React.createElement("span", {
  className: "bn-dot"
}, ".")) : t;
function PageHeader({
  title,
  subtitle,
  eyebrow,
  tags,
  actions,
  dark = true,
  size = 'lg'
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: 'bn-page-header bn-grid' + (size === 'md' ? ' bn-page-header--md' : '') + (dark ? ' bn-dark' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "container inner"
  }, eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, eyebrow), /*#__PURE__*/React.createElement("h1", {
    className: "page-title"
  }, withDot(title)), subtitle && /*#__PURE__*/React.createElement("p", {
    className: "page-subtitle"
  }, subtitle), tags && tags.length > 0 && /*#__PURE__*/React.createElement(__ds_scope.TagList, {
    items: tags
  }), actions && /*#__PURE__*/React.createElement("div", {
    className: "actions"
  }, actions)));
}
Object.assign(__ds_scope, { PageHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PageHeader/PageHeader.jsx", error: String((e && e.message) || e) }); }

// components/forms/Choice/Choice.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Choice({
  type,
  label,
  className,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ['bn-choice', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({}, rest, {
    type: type
  })), /*#__PURE__*/React.createElement("span", null, label));
}
function Checkbox(props) {
  return /*#__PURE__*/React.createElement(Choice, _extends({}, props, {
    type: "checkbox"
  }));
}
function Radio(props) {
  return /*#__PURE__*/React.createElement(Choice, _extends({}, props, {
    type: "radio"
  }));
}
function ChoiceGroup({
  legend,
  hint,
  error,
  children,
  className
}) {
  const id = React.useId();
  const note = error || hint;
  return /*#__PURE__*/React.createElement("fieldset", {
    className: ['bn-choice-group', error && 'is-invalid', className].filter(Boolean).join(' '),
    "aria-describedby": note ? id : undefined
  }, /*#__PURE__*/React.createElement("legend", null, legend), children, note && /*#__PURE__*/React.createElement("p", {
    className: error ? 'error' : 'hint',
    id: id
  }, note));
}
Object.assign(__ds_scope, { Checkbox, Radio, ChoiceGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Choice/Choice.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Label, control, then the error or the hint. Other props (value, onChange, autoComplete, rows...) go to the control.
function Field({
  label,
  hint,
  error,
  options,
  placeholder,
  multiline = false,
  full = false,
  required,
  id,
  className,
  ...rest
}) {
  const auto = React.useId();
  const fieldId = id || auto;
  const note = error || hint;
  const control = {
    ...rest,
    id: fieldId,
    required,
    className: 'bn-input' + (error ? ' is-invalid' : ''),
    'aria-invalid': error ? true : undefined,
    'aria-describedby': note ? fieldId + '-note' : undefined
  };
  return /*#__PURE__*/React.createElement("div", {
    className: ['bn-field', full && 'bn-field--full', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId
  }, label, required && /*#__PURE__*/React.createElement("span", {
    className: "req",
    "aria-hidden": "true"
  }, " *")), options ? /*#__PURE__*/React.createElement("select", control, placeholder && /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder), options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o))) : multiline ? /*#__PURE__*/React.createElement("textarea", _extends({
    rows: 5,
    placeholder: placeholder
  }, control)) : /*#__PURE__*/React.createElement("input", _extends({
    type: "text",
    placeholder: placeholder
  }, control)), note && /*#__PURE__*/React.createElement("p", {
    className: error ? 'error' : 'hint',
    id: fieldId + '-note'
  }, note));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/ContactForm/ContactForm.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const FIELDS = [{
  id: 'name',
  label: 'Imię i nazwisko',
  required: true,
  autoComplete: 'name'
}, {
  id: 'company',
  label: 'Nazwa firmy',
  required: true,
  autoComplete: 'organization'
}, {
  id: 'email',
  label: 'E-mail',
  required: true,
  type: 'email',
  autoComplete: 'email'
}, {
  id: 'phone',
  label: 'Telefon',
  type: 'tel',
  autoComplete: 'tel'
}, {
  id: 'team',
  label: 'Wielkość zespołu IT',
  required: true,
  full: true,
  placeholder: 'Wybierz…',
  options: ['do 10 osób', '10-30 osób', '30-80 osób', 'ponad 80 osób']
}, {
  id: 'description',
  label: 'Opis wyzwania',
  required: true,
  full: true,
  multiline: true,
  rows: 8
}];
const EMPTY = Object.fromEntries(FIELDS.map(f => [f.id, '']));
function validate(v) {
  const errs = {};
  FIELDS.forEach(f => {
    if (f.required && !v[f.id].trim()) errs[f.id] = 'To pole jest wymagane.';
  });
  if (!errs.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errs.email = 'Wpisz adres w formacie nazwa@firma.pl.';
  return errs;
}
function ContactForm({
  onSubmit,
  submitLabel = 'Wyślij zapytanie',
  privacyHref,
  contactEmail
}) {
  const [v, setV] = React.useState(EMPTY);
  const [errs, setErrs] = React.useState({});
  const [tried, setTried] = React.useState(false);
  // idle -> sending -> sent, or failed; from failed the user sends again
  const [status, setStatus] = React.useState('idle');
  const form = React.useRef(null);
  const done = React.useRef(null);
  // After the first submit, errors follow the input so a fixed field clears at once.
  const set = k => e => {
    const next = {
      ...v,
      [k]: e.target.value
    };
    setV(next);
    if (tried) setErrs(validate(next));
  };
  const submit = async e => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(v);
    setTried(true);
    setErrs(found);
    const first = FIELDS.find(f => found[f.id]);
    if (first) {
      const el = form.current.querySelector('#cf-' + first.id);
      el.focus({
        preventScroll: true
      });
      el.scrollIntoView({
        block: 'center'
      });
      return;
    }
    setStatus('sending');
    try {
      if (onSubmit) await onSubmit(v);
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('failed');
    }
  };
  // The button was disabled while sending and lost focus, so each result puts focus back where the user continues.
  React.useEffect(() => {
    if (status === 'sent') {
      done.current.focus({
        preventScroll: true
      });
      done.current.scrollIntoView({
        block: 'center'
      });
    }
    if (status === 'failed') form.current.querySelector('[type=submit]').focus({
      preventScroll: true
    });
  }, [status]);
  if (status === 'sent') {
    return /*#__PURE__*/React.createElement("div", {
      className: "bn-form-done",
      ref: done,
      tabIndex: -1,
      role: "status"
    }, /*#__PURE__*/React.createElement("p", {
      className: "title"
    }, "Dzi\u0119ki, wiadomo\u015B\u0107 dotar\u0142a."), /*#__PURE__*/React.createElement("p", {
      className: "text"
    }, "Odezw\u0119 si\u0119 w ci\u0105gu jednego dnia roboczego z propozycj\u0105 terminu rozmowy."), /*#__PURE__*/React.createElement(__ds_scope.Button, {
      as: "button",
      variant: "link",
      onClick: () => {
        setV(EMPTY);
        setErrs({});
        setTried(false);
        setStatus('idle');
      }
    }, "Wy\u015Blij kolejne zapytanie"));
  }
  const count = Object.keys(errs).length;
  const sending = status === 'sending';
  const failed = status === 'failed';
  return /*#__PURE__*/React.createElement("form", {
    className: "bn-form",
    noValidate: true,
    onSubmit: submit,
    ref: form
  }, /*#__PURE__*/React.createElement("p", {
    className: "bn-sr-only",
    role: "status",
    "aria-live": "polite"
  }, sending ? 'Wysyłam wiadomość.' : count ? count === 1 ? 'Popraw jedno pole.' : 'Popraw ' + count + (count < 5 ? ' pola.' : ' pól.') : ''), /*#__PURE__*/React.createElement("div", {
    className: "bn-field-grid"
  }, FIELDS.map(({
    id,
    ...f
  }) => /*#__PURE__*/React.createElement(__ds_scope.Field, _extends({
    key: id
  }, f, {
    id: 'cf-' + id,
    value: v[id],
    onChange: set(id),
    error: errs[id]
  })))), /*#__PURE__*/React.createElement("div", {
    className: "actions"
  }, failed && /*#__PURE__*/React.createElement(__ds_scope.Message, {
    tone: "error",
    title: "Nie uda\u0142o si\u0119 wys\u0142a\u0107 wiadomo\u015Bci."
  }, "Tekst zosta\u0142 w formularzu. Spr\xF3buj ponownie", contactEmail ? /*#__PURE__*/React.createElement(React.Fragment, null, " albo napisz na ", /*#__PURE__*/React.createElement("a", {
    href: 'mailto:' + contactEmail
  }, contactEmail)) : ' za chwilę', "."), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    as: "button",
    type: "submit",
    arrow: !sending,
    disabled: sending
  }, sending ? 'Wysyłam…' : failed ? 'Wyślij ponownie' : submitLabel), /*#__PURE__*/React.createElement("p", {
    className: "note"
  }, "Dane z formularza wykorzystam tylko do odpowiedzi na zapytanie.", privacyHref && /*#__PURE__*/React.createElement(React.Fragment, null, " ", /*#__PURE__*/React.createElement("a", {
    href: privacyHref
  }, "Polityka prywatno\u015Bci")))));
}
Object.assign(__ds_scope, { ContactForm });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/ContactForm/ContactForm.jsx", error: String((e && e.message) || e) }); }

__ds_ns.CaseStudyCard = __ds_scope.CaseStudyCard;

__ds_ns.CooperationCard = __ds_scope.CooperationCard;

__ds_ns.Step = __ds_scope.Step;

__ds_ns.Steps = __ds_scope.Steps;

__ds_ns.ArticleHeader = __ds_scope.ArticleHeader;

__ds_ns.ArticleImage = __ds_scope.ArticleImage;

__ds_ns.ArticleLayout = __ds_scope.ArticleLayout;

__ds_ns.ArticleToc = __ds_scope.ArticleToc;

__ds_ns.ChallengeBlock = __ds_scope.ChallengeBlock;

__ds_ns.Faq = __ds_scope.Faq;

__ds_ns.Pagination = __ds_scope.Pagination;

__ds_ns.PullQuote = __ds_scope.PullQuote;

__ds_ns.Table = __ds_scope.Table;

__ds_ns.TimelineItem = __ds_scope.TimelineItem;

__ds_ns.Timeline = __ds_scope.Timeline;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.CheckList = __ds_scope.CheckList;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Message = __ds_scope.Message;

__ds_ns.PageHeader = __ds_scope.PageHeader;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.Segments = __ds_scope.Segments;

__ds_ns.Counter = __ds_scope.Counter;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Status = __ds_scope.Status;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.TagList = __ds_scope.TagList;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.ChoiceGroup = __ds_scope.ChoiceGroup;

__ds_ns.ContactForm = __ds_scope.ContactForm;

__ds_ns.Field = __ds_scope.Field;

})();
