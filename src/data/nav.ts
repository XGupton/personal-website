// Main navigation, in display order. To add a section, add a line here:
// the header renders whatever is in this list, and wraps onto a second line on
// narrow screens if it needs to.
//
// `href` for a page is its path with a trailing slash (e.g. '/projects/'); the
// header marks it as the current page on that path and any page beneath it.
export const navLinks: { href: string; label: string }[] = [
  { href: '/projects/', label: 'projects' },
  { href: '/#writing', label: 'writing' },
  { href: '/beyond-work/', label: 'beyond work' },
];
