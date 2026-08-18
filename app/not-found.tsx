import { site } from '@/lib/site';

export default function NotFound() {
  return <main><h1>Page not found</h1><p><a href={site.url}>Return home</a> or <a href={site.repository}>visit GitHub</a>.</p></main>;
}
