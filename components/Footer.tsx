import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <p>Built by volunteers for the OpsDev.nz Collective.</p>
      <nav aria-label="Footer navigation">
        <a href={site.collective}>OpsDev.nz</a>
        <a href={`${site.repository}/blob/main/CONTRIBUTING.md`}>Contributing</a>
        <a href={`${site.repository}/blob/main/CODE_OF_CONDUCT.md`}>Code of conduct</a>
        <a href={`${site.repository}/blob/main/SECURITY.md`}>Security</a>
      </nav>
    </footer>
  );
}
