export function basePath(): string {
  return import.meta.env.BASE_URL.replace(/\/$/, "");
}

export function href(to: string): string {
  if (/^(https?:|tel:|mailto:|#)/.test(to)) return to;
  const base = basePath();
  const path = to.startsWith("/") ? to : `/${to}`;
  if (base && (path === base || path.startsWith(`${base}/`))) return path;
  return `${base}${path}` || "/";
}

export function asset(file: string): string {
  return `${basePath()}/${file.replace(/^\//, "")}`;
}
