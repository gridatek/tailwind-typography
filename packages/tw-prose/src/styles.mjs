/** `prose`: selector → declarations. "&" is the prose element itself. */
export const base = {
  '&': {
    color: 'var(--tw-prose-body)',
    maxWidth: '65ch',
    fontSize: 'var(--text-base)',
    lineHeight: 'calc(var(--leading-normal) + 0.25)',
  },
  p: {
    marginTop: '1.25em',
    marginBottom: '1.25em',
  },
  "[class~='lead']": {
    color: 'var(--tw-prose-lead)',
    fontSize: '1.25em',
    lineHeight: '1.6',
    marginTop: '1.2em',
    marginBottom: '1.2em',
  },
  a: {
    color: 'var(--tw-prose-links)',
    textDecoration: 'underline',
    fontWeight: 'var(--font-weight-medium)',
  },
  strong: {
    color: 'var(--tw-prose-bold)',
    fontWeight: 'var(--font-weight-semibold)',
  },
  'a strong': {
    color: 'inherit',
  },
  'blockquote strong': {
    color: 'inherit',
  },
  'thead th strong': {
    color: 'inherit',
  },
  ol: {
    listStyleType: 'decimal',
    marginTop: '1.25em',
    marginBottom: '1.25em',
    paddingInlineStart: '1.625em',
  },
  "ol[type='A']": {
    listStyleType: 'upper-alpha',
  },
  "ol[type='a']": {
    listStyleType: 'lower-alpha',
  },
  "ol[type='A' s]": {
    listStyleType: 'upper-alpha',
  },
  "ol[type='a' s]": {
    listStyleType: 'lower-alpha',
  },
  "ol[type='I']": {
    listStyleType: 'upper-roman',
  },
  "ol[type='i']": {
    listStyleType: 'lower-roman',
  },
  "ol[type='I' s]": {
    listStyleType: 'upper-roman',
  },
  "ol[type='i' s]": {
    listStyleType: 'lower-roman',
  },
  "ol[type='1']": {
    listStyleType: 'decimal',
  },
  ul: {
    listStyleType: 'disc',
    marginTop: '1.25em',
    marginBottom: '1.25em',
    paddingInlineStart: '1.625em',
  },
  'ol > li::marker': {
    fontWeight: 'var(--font-weight-normal)',
    color: 'var(--tw-prose-counters)',
  },
  'ul > li::marker': {
    color: 'var(--tw-prose-bullets)',
  },
  dt: {
    color: 'var(--tw-prose-headings)',
    fontWeight: 'var(--font-weight-semibold)',
    marginTop: '1.25em',
  },
  hr: {
    borderColor: 'var(--tw-prose-hr)',
    borderTopWidth: '1px',
    marginTop: '3em',
    marginBottom: '3em',
  },
  blockquote: {
    fontWeight: 'var(--font-weight-medium)',
    fontStyle: 'italic',
    color: 'var(--tw-prose-quotes)',
    borderInlineStartWidth: '0.25rem',
    borderInlineStartColor: 'var(--tw-prose-quote-borders)',
    quotes: "'\\201C' '\\201D' '\\2018' '\\2019'",
    marginTop: '1.6em',
    marginBottom: '1.6em',
    paddingInlineStart: '1em',
  },
  'blockquote p:first-of-type::before': {
    content: 'open-quote',
  },
  'blockquote p:last-of-type::after': {
    content: 'close-quote',
  },
  h1: {
    color: 'var(--tw-prose-headings)',
    fontWeight: 'var(--font-weight-extrabold)',
    fontSize: '2.25em',
    marginTop: '0',
    marginBottom: '0.8888889em',
    lineHeight: '1.1111111',
  },
  'h1 strong': {
    fontWeight: 'var(--font-weight-black)',
    color: 'inherit',
  },
  h2: {
    color: 'var(--tw-prose-headings)',
    fontWeight: 'var(--font-weight-bold)',
    fontSize: '1.5em',
    marginTop: '2em',
    marginBottom: '1em',
    lineHeight: '1.3333333',
  },
  'h2 strong': {
    fontWeight: 'var(--font-weight-extrabold)',
    color: 'inherit',
  },
  h3: {
    color: 'var(--tw-prose-headings)',
    fontWeight: 'var(--font-weight-semibold)',
    fontSize: '1.25em',
    marginTop: '1.6em',
    marginBottom: '0.6em',
    lineHeight: '1.6',
  },
  'h3 strong': {
    fontWeight: 'var(--font-weight-bold)',
    color: 'inherit',
  },
  h4: {
    color: 'var(--tw-prose-headings)',
    fontWeight: 'var(--font-weight-semibold)',
    marginTop: '1.5em',
    marginBottom: '0.5em',
    lineHeight: 'var(--leading-normal)',
  },
  'h4 strong': {
    fontWeight: 'var(--font-weight-bold)',
    color: 'inherit',
  },
  img: {
    marginTop: '2em',
    marginBottom: '2em',
  },
  picture: {
    display: 'block',
    marginTop: '2em',
    marginBottom: '2em',
  },
  video: {
    marginTop: '2em',
    marginBottom: '2em',
  },
  kbd: {
    fontWeight: 'var(--font-weight-medium)',
    fontFamily: 'inherit',
    color: 'var(--tw-prose-kbd)',
    boxShadow:
      '0 0 0 1px color-mix(in oklab, var(--tw-prose-kbd-shadows) 10%, transparent), 0 3px 0 color-mix(in oklab, var(--tw-prose-kbd-shadows) 10%, transparent)',
    fontSize: '0.875em',
    borderRadius: '0.3125rem',
    paddingTop: '0.1875em',
    paddingInlineEnd: '0.375em',
    paddingBottom: '0.1875em',
    paddingInlineStart: '0.375em',
  },
  code: {
    color: 'var(--tw-prose-code)',
    fontWeight: 'var(--font-weight-semibold)',
    fontSize: '0.875em',
  },
  'code::before': {
    content: "'`'",
  },
  'code::after': {
    content: "'`'",
  },
  'a code': {
    color: 'inherit',
  },
  'h1 code': {
    color: 'inherit',
  },
  'h2 code': {
    color: 'inherit',
    fontSize: '0.875em',
  },
  'h3 code': {
    color: 'inherit',
    fontSize: '0.9em',
  },
  'h4 code': {
    color: 'inherit',
  },
  'blockquote code': {
    color: 'inherit',
  },
  'thead th code': {
    color: 'inherit',
  },
  pre: {
    color: 'var(--tw-prose-pre-code)',
    backgroundColor: 'var(--tw-prose-pre-bg)',
    overflowX: 'auto',
    fontWeight: 'var(--font-weight-normal)',
    fontSize: '0.875em',
    lineHeight: '1.7142857',
    marginTop: '1.7142857em',
    marginBottom: '1.7142857em',
    borderRadius: 'var(--radius-md)',
    paddingTop: '0.8571429em',
    paddingInlineEnd: '1.1428571em',
    paddingBottom: '0.8571429em',
    paddingInlineStart: '1.1428571em',
  },
  'pre code': {
    backgroundColor: 'transparent',
    borderWidth: '0',
    borderRadius: '0',
    padding: '0',
    fontWeight: 'inherit',
    color: 'inherit',
    fontSize: 'inherit',
    fontFamily: 'inherit',
    lineHeight: 'inherit',
  },
  'pre code::before': {
    content: 'none',
  },
  'pre code::after': {
    content: 'none',
  },
  table: {
    width: '100%',
    tableLayout: 'auto',
    marginTop: '2em',
    marginBottom: '2em',
    fontSize: '0.875em',
    lineHeight: '1.7142857',
  },
  thead: {
    borderBottomWidth: '1px',
    borderBottomColor: 'var(--tw-prose-th-borders)',
  },
  'thead th': {
    color: 'var(--tw-prose-headings)',
    fontWeight: 'var(--font-weight-semibold)',
    verticalAlign: 'bottom',
    paddingInlineEnd: '0.5714286em',
    paddingBottom: '0.5714286em',
    paddingInlineStart: '0.5714286em',
  },
  'tbody tr': {
    borderBottomWidth: '1px',
    borderBottomColor: 'var(--tw-prose-td-borders)',
  },
  'tbody tr:last-child': {
    borderBottomWidth: '0',
  },
  'tbody td': {
    verticalAlign: 'baseline',
  },
  tfoot: {
    borderTopWidth: '1px',
    borderTopColor: 'var(--tw-prose-th-borders)',
  },
  'tfoot td': {
    verticalAlign: 'top',
  },
  'th, td': {
    textAlign: 'start',
  },
  'figure > *': {
    marginTop: '0',
    marginBottom: '0',
  },
  figcaption: {
    color: 'var(--tw-prose-captions)',
    fontSize: '0.875em',
    lineHeight: '1.4285714',
    marginTop: '0.8571429em',
  },
  'picture > img': {
    marginTop: '0',
    marginBottom: '0',
  },
  li: {
    marginTop: '0.5em',
    marginBottom: '0.5em',
  },
  'ol > li': {
    paddingInlineStart: '0.375em',
  },
  'ul > li': {
    paddingInlineStart: '0.375em',
  },
  '> ul > li p': {
    marginTop: '0.75em',
    marginBottom: '0.75em',
  },
  '> ul > li > p:first-child': {
    marginTop: '1.25em',
  },
  '> ul > li > p:last-child': {
    marginBottom: '1.25em',
  },
  '> ol > li > p:first-child': {
    marginTop: '1.25em',
  },
  '> ol > li > p:last-child': {
    marginBottom: '1.25em',
  },
  'ul ul, ul ol, ol ul, ol ol': {
    marginTop: '0.75em',
    marginBottom: '0.75em',
  },
  dl: {
    marginTop: '1.25em',
    marginBottom: '1.25em',
  },
  dd: {
    marginTop: '0.5em',
    paddingInlineStart: '1.625em',
  },
  'hr + *': {
    marginTop: '0',
  },
  'h2 + *': {
    marginTop: '0',
  },
  'h3 + *': {
    marginTop: '0',
  },
  'h4 + *': {
    marginTop: '0',
  },
  'thead th:first-child': {
    paddingInlineStart: '0',
  },
  'thead th:last-child': {
    paddingInlineEnd: '0',
  },
  'tbody td, tfoot td': {
    paddingTop: '0.5714286em',
    paddingInlineEnd: '0.5714286em',
    paddingBottom: '0.5714286em',
    paddingInlineStart: '0.5714286em',
  },
  'tbody td:first-child, tfoot td:first-child': {
    paddingInlineStart: '0',
  },
  'tbody td:last-child, tfoot td:last-child': {
    paddingInlineEnd: '0',
  },
  figure: {
    marginTop: '2em',
    marginBottom: '2em',
  },
  '> :first-child': {
    marginTop: '0',
  },
  '> :last-child': {
    marginBottom: '0',
  },
};

/** `prose-sm` … `prose-2xl`: selector → property → one value per size, or a single value when all sizes agree. */
export const sizeNames = ['sm', 'lg', 'xl', '2xl'];

export const sizes = {
  '&': {
    fontSize: ['var(--text-sm)', 'var(--text-lg)', 'var(--text-xl)', 'var(--text-2xl)'],
    lineHeight: ['1.7142857', '1.7777778', '1.8', '1.6666667'],
  },
  p: {
    marginTop: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
    marginBottom: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
  },
  "[class~='lead']": {
    fontSize: ['1.2857143em', '1.2222222em', '1.2em', '1.25em'],
    lineHeight: ['1.5555556', '1.4545455', 'var(--leading-normal)', '1.4666667'],
    marginTop: ['0.8888889em', '1.0909091em', '1em', '1.0666667em'],
    marginBottom: ['0.8888889em', '1.0909091em', '1em', '1.0666667em'],
  },
  blockquote: {
    marginTop: ['1.3333333em', '1.6666667em', '1.6em', '1.7777778em'],
    marginBottom: ['1.3333333em', '1.6666667em', '1.6em', '1.7777778em'],
    paddingInlineStart: ['1.1111111em', '1em', '1.0666667em', '1.1111111em'],
  },
  h1: {
    fontSize: ['2.1428571em', '2.6666667em', '2.8em', '2.6666667em'],
    marginTop: '0',
    marginBottom: ['0.8em', '0.8333333em', '0.8571429em', '0.875em'],
    lineHeight: ['1.2', '1', '1', '1'],
  },
  h2: {
    fontSize: ['1.4285714em', '1.6666667em', '1.8em', '2em'],
    marginTop: ['1.6em', '1.8666667em', '1.5555556em', '1.5em'],
    marginBottom: ['0.8em', '1.0666667em', '0.8888889em', '0.8333333em'],
    lineHeight: ['1.4', '1.3333333', '1.1111111', '1.0833333'],
  },
  h3: {
    fontSize: ['1.2857143em', '1.3333333em', '1.5em', '1.5em'],
    marginTop: ['1.5555556em', '1.6666667em', '1.6em', '1.5555556em'],
    marginBottom: ['0.4444444em', '0.6666667em', '0.6666667em', '0.6666667em'],
    lineHeight: ['1.5555556', 'var(--leading-normal)', '1.3333333', '1.2222222'],
  },
  h4: {
    marginTop: ['1.4285714em', '1.7777778em', '1.8em', '1.6666667em'],
    marginBottom: ['0.5714286em', '0.4444444em', '0.6em', '0.6666667em'],
    lineHeight: ['1.4285714', '1.5555556', '1.6', 'var(--leading-normal)'],
  },
  img: {
    marginTop: ['1.7142857em', '1.7777778em', '2em', '2em'],
    marginBottom: ['1.7142857em', '1.7777778em', '2em', '2em'],
  },
  picture: {
    marginTop: ['1.7142857em', '1.7777778em', '2em', '2em'],
    marginBottom: ['1.7142857em', '1.7777778em', '2em', '2em'],
  },
  'picture > img': {
    marginTop: '0',
    marginBottom: '0',
  },
  video: {
    marginTop: ['1.7142857em', '1.7777778em', '2em', '2em'],
    marginBottom: ['1.7142857em', '1.7777778em', '2em', '2em'],
  },
  kbd: {
    fontSize: ['0.8571429em', '0.8888889em', '0.9em', '0.8333333em'],
    borderRadius: ['0.3125rem', '0.3125rem', '0.3125rem', 'var(--radius-md)'],
    paddingTop: ['0.1428571em', '0.2222222em', '0.25em', '0.25em'],
    paddingInlineEnd: ['0.3571429em', '0.4444444em', '0.4em', '0.3333333em'],
    paddingBottom: ['0.1428571em', '0.2222222em', '0.25em', '0.25em'],
    paddingInlineStart: ['0.3571429em', '0.4444444em', '0.4em', '0.3333333em'],
  },
  code: {
    fontSize: ['0.8571429em', '0.8888889em', '0.9em', '0.8333333em'],
  },
  'h2 code': {
    fontSize: ['0.9em', '0.8666667em', '0.8611111em', '0.875em'],
  },
  'h3 code': {
    fontSize: ['0.8888889em', '0.875em', '0.9em', '0.8888889em'],
  },
  pre: {
    fontSize: ['0.8571429em', '0.8888889em', '0.9em', '0.8333333em'],
    lineHeight: ['1.6666667', 'calc(var(--leading-normal) + 0.25)', '1.7777778', '1.8'],
    marginTop: ['1.6666667em', '2em', '2em', '2em'],
    marginBottom: ['1.6666667em', '2em', '2em', '2em'],
    borderRadius: ['var(--radius-sm)', 'var(--radius-md)', '0.5rem', '0.5rem'],
    paddingTop: ['0.6666667em', '1em', '1.1111111em', '1.2em'],
    paddingInlineEnd: ['1em', '1.5em', '1.3333333em', '1.6em'],
    paddingBottom: ['0.6666667em', '1em', '1.1111111em', '1.2em'],
    paddingInlineStart: ['1em', '1.5em', '1.3333333em', '1.6em'],
  },
  ol: {
    marginTop: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
    marginBottom: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
    paddingInlineStart: ['1.5714286em', '1.5555556em', '1.6em', '1.5833333em'],
  },
  ul: {
    marginTop: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
    marginBottom: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
    paddingInlineStart: ['1.5714286em', '1.5555556em', '1.6em', '1.5833333em'],
  },
  li: {
    marginTop: ['0.2857143em', '0.6666667em', '0.6em', '0.5em'],
    marginBottom: ['0.2857143em', '0.6666667em', '0.6em', '0.5em'],
  },
  'ol > li': {
    paddingInlineStart: ['0.4285714em', '0.4444444em', '0.4em', '0.4166667em'],
  },
  'ul > li': {
    paddingInlineStart: ['0.4285714em', '0.4444444em', '0.4em', '0.4166667em'],
  },
  '> ul > li p': {
    marginTop: ['0.5714286em', '0.8888889em', '0.8em', '0.8333333em'],
    marginBottom: ['0.5714286em', '0.8888889em', '0.8em', '0.8333333em'],
  },
  '> ul > li > p:first-child': {
    marginTop: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
  },
  '> ul > li > p:last-child': {
    marginBottom: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
  },
  '> ol > li > p:first-child': {
    marginTop: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
  },
  '> ol > li > p:last-child': {
    marginBottom: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
  },
  'ul ul, ul ol, ol ul, ol ol': {
    marginTop: ['0.5714286em', '0.8888889em', '0.8em', '0.6666667em'],
    marginBottom: ['0.5714286em', '0.8888889em', '0.8em', '0.6666667em'],
  },
  dl: {
    marginTop: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
    marginBottom: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
  },
  dt: {
    marginTop: ['1.1428571em', '1.3333333em', '1.2em', '1.3333333em'],
  },
  dd: {
    marginTop: ['0.2857143em', '0.6666667em', '0.6em', '0.5em'],
    paddingInlineStart: ['1.5714286em', '1.5555556em', '1.6em', '1.5833333em'],
  },
  hr: {
    marginTop: ['2.8571429em', '3.1111111em', '2.8em', '3em'],
    marginBottom: ['2.8571429em', '3.1111111em', '2.8em', '3em'],
  },
  'hr + *': {
    marginTop: '0',
  },
  'h2 + *': {
    marginTop: '0',
  },
  'h3 + *': {
    marginTop: '0',
  },
  'h4 + *': {
    marginTop: '0',
  },
  table: {
    fontSize: ['0.8571429em', '0.8888889em', '0.9em', '0.8333333em'],
    lineHeight: ['var(--leading-normal)', 'var(--leading-normal)', '1.5555556', '1.4'],
  },
  'thead th': {
    paddingInlineEnd: ['1em', '0.75em', '0.6666667em', '0.6em'],
    paddingBottom: ['0.6666667em', '0.75em', '0.8888889em', '0.8em'],
    paddingInlineStart: ['1em', '0.75em', '0.6666667em', '0.6em'],
  },
  'thead th:first-child': {
    paddingInlineStart: '0',
  },
  'thead th:last-child': {
    paddingInlineEnd: '0',
  },
  'tbody td, tfoot td': {
    paddingTop: ['0.6666667em', '0.75em', '0.8888889em', '0.8em'],
    paddingInlineEnd: ['1em', '0.75em', '0.6666667em', '0.6em'],
    paddingBottom: ['0.6666667em', '0.75em', '0.8888889em', '0.8em'],
    paddingInlineStart: ['1em', '0.75em', '0.6666667em', '0.6em'],
  },
  'tbody td:first-child, tfoot td:first-child': {
    paddingInlineStart: '0',
  },
  'tbody td:last-child, tfoot td:last-child': {
    paddingInlineEnd: '0',
  },
  figure: {
    marginTop: ['1.7142857em', '1.7777778em', '2em', '2em'],
    marginBottom: ['1.7142857em', '1.7777778em', '2em', '2em'],
  },
  'figure > *': {
    marginTop: '0',
    marginBottom: '0',
  },
  figcaption: {
    fontSize: ['0.8571429em', '0.8888889em', '0.9em', '0.8333333em'],
    lineHeight: ['1.3333333', 'var(--leading-normal)', '1.5555556', '1.6'],
    marginTop: ['0.6666667em', '1em', '1em', '1em'],
  },
  '> :first-child': {
    marginTop: '0',
  },
  '> :last-child': {
    marginBottom: '0',
  },
};

/** Colour variables: name → [light, dark]. A number is a shade of the theme's grey. */
export const colors = {
  body: [700, 300],
  headings: [900, 'var(--color-white)'],
  lead: [600, 400],
  links: [900, 'var(--color-white)'],
  bold: [900, 'var(--color-white)'],
  counters: [500, 400],
  bullets: [300, 600],
  hr: [200, 700],
  quotes: [900, 100],
  'quote-borders': [200, 700],
  captions: [500, 400],
  kbd: [900, 'var(--color-white)'],
  'kbd-shadows': [900, 'var(--color-white)'],
  code: [900, 'var(--color-white)'],
  'pre-code': [200, 300],
  'pre-bg': [800, 'color-mix(in oklab, var(--color-black) 50%, transparent)'],
  'th-borders': [300, 600],
  'td-borders': [200, 700],
};

/** Colours used when no theme class is set: gray, with darker bullets than prose-gray. */
export const defaultColors = { ...colors, bullets: [400, 600] };

export const greys = ['slate', 'gray', 'zinc', 'neutral', 'stone'];

/** Element modifiers: name → selector. */
export const modifiers = {
  headings: 'h1, h2, h3, h4, h5, h6, th',
  ...Object.fromEntries(
    [
      ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a', 'blockquote', 'figure', 'figcaption'],
      ...['strong', 'em', 'kbd', 'code', 'pre', 'ol', 'ul', 'li', 'dl', 'dt', 'dd', 'table'],
      ...['thead', 'tr', 'th', 'td', 'img', 'picture', 'video', 'hr'],
    ].map((element) => [element, element]),
  ),
  lead: "[class~='lead']",
};
