/**
 * 给站内路径拼上 base 前缀（GitHub Pages 项目站必需）。
 * withBase('/')        -> '/onedeer_blog/'
 * withBase('/about/')  -> '/onedeer_blog/about/'
 */
export function withBase(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}
