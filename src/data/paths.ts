export function href(to: string): string {
  if (/^(https?:|tel:|mailto:|#)/.test(to)) return to;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const path = to.startsWith("/") ? to : `/${to}`;
  return `${base}${path}` || "/";
}
