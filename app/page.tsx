import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { OpportunityList } from '@/components/OpportunityList';
import { contributionAreas } from '@/lib/constants/contribution-areas';
import { featuredOpportunities } from '@/lib/opportunities';
import { site } from '@/lib/site';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">OpsDev.nz Collective · Aotearoa</p>
            <h1 id="hero-title">Make a useful<br /><em>first move.</em></h1>
            <p className="lede">A friendly, practical place to contribute to real work, learn in public, and meet people who care about better technology.</p>
            <div className="actions"><a className="button" href={site.onboarding}>Start contributing <span aria-hidden="true">↗</span></a><a className="button button-secondary" href={site.issues}>Explore open work</a></div>
          </div>
          <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-stamp"><span>OPEN</span><span>COLLECTIVE</span><b>NZ</b></div><p>People · practice · progress</p></div>
        </section>

        <section className="content-section intro" aria-labelledby="why-title">
          <p className="eyebrow">Why contribute</p>
          <div className="split-heading"><h2 id="why-title">A welcome place to practise real collaboration.</h2><p>Work openly, make improvements that matter, and learn through kind feedback and shared responsibility.</p></div>
        </section>

        <section id="opportunities" className="content-section" aria-labelledby="opportunities-title">
          <p className="eyebrow">Ways to help</p>
          <h2 id="opportunities-title">Bring the skills<br />you have.</h2>
          <div className="area-list">{contributionAreas.map((area) => <article className="area-card" key={area.number}><span>{area.number}</span><h3>{area.title}</h3><p>{area.text}</p></article>)}</div>
          <div className="featured-work"><div><p className="eyebrow">Open now</p><h3>Find a good first issue.</h3><p>Small, well-scoped tasks are a good way to begin.</p></div><OpportunityList opportunities={featuredOpportunities} /></div>
        </section>

        <section id="getting-started" className="content-section start-section" aria-labelledby="start-title">
          <p className="eyebrow">Getting started</p>
          <div className="start-grid"><h2 id="start-title">Your first contribution, clearly mapped.</h2><ol className="steps"><li><span>01</span><div><strong>Say hello</strong><p>Use the community channel in the onboarding guide.</p></div></li><li><span>02</span><div><strong>Choose an issue</strong><p>Leave a comment before you begin so everyone is aligned.</p></div></li><li><span>03</span><div><strong>Open a PR</strong><p>Build locally, sign your reviewed commit, and link the issue.</p></div></li></ol></div>
          <a className="text-link arrow-link" href={site.onboarding}>Read the full onboarding guide <span aria-hidden="true">→</span></a>
        </section>

        <section className="rules" aria-labelledby="rules-title"><div><p className="eyebrow eyebrow-light">A shared standard</p><h2 id="rules-title">Contribute with care.</h2></div><p>AI assistance is welcome. A human must review and sign every commit, and stand behind the change. That is how we keep this community open and accountable.</p></section>
      </main>
      <Footer />
    </>
  );
}
