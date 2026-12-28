/**
 * Resolves a path inside /public relative to the served document, so the
 * single-file build works whether it is hosted at the domain root or in a
 * sub-folder. (The site uses hash routing, so the document path never changes.)
 */
export function asset(path: string): string {
  return `./${path.replace(/^\/+/, "")}`;
}
