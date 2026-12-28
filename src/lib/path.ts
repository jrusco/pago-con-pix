/** Public URL path for a build pathname: build.format "file" can expose ".html". */
export function normalizePath(pathname: string): string {
  return pathname.replace(/(\/index)?\.html$/, '').replace(/\/$/, '') || '/';
}
