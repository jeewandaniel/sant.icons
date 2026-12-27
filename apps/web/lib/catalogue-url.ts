// Scope browser caching to the UI: the documented unversioned API stays unchanged.
export function catalogueUrl(path: string): string {
  const version = process.env.NEXT_PUBLIC_CATALOGUE_VERSION;
  return version ? `${path}?catalogue=${version}` : path;
}
