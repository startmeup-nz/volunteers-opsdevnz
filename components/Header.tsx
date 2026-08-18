import { site } from '@/lib/site';

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#main-content">{site.name}</a>
      <nav aria-label="Primary navigation">
        <a href="#opportunities">Ways to help</a>
        <a href="#getting-started">Get started</a>
        <a href={site.repository}>GitHub</a>
      </nav>
    </header>
  );
}
