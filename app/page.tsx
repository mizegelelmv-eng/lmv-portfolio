import Link from 'next/link';
import { profile, projects, services } from '../lib/content';
import { ProjectVisual } from '../components/ProjectVisual';

export default function Home() {
  return <main id="contenu">
    <section className="hero" id="accueil"><div className="container hero-grid">
      <div className="hero-copy"><p className="eyebrow"><span className="signal"/> Développeur web freelance</p>
        <h1>Des expériences web <span>avec du caractère.</span></h1>
        <p className="intro">Je suis {profile.name}, développeur web basé à {profile.location}. Je crée des interfaces modernes, accessibles et adaptées à vos besoins.</p>
        <div className="hero-actions"><Link className="button button-dark" href="#projets">Découvrir mes projets <span>↗</span></Link>
          <Link className="button button-plain" href="#contact">Me contacter <span>→</span></Link></div>
      </div>
      <div className="hero-art" aria-label="Sculpture abstraite en forme de nœud métallique vert" role="img">
        <div className="art-grid"/><div className="art-top"><span>LMV / STUDIO</span><span>FIG. 01</span></div>
        {/* The local illustration is a static SVG. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/sculpture.svg'} alt="" width="560" height="440" />
        <div className="art-bottom"><span>FORME & CODE</span><span>✳</span></div>
      </div>
    </div></section>
    <section className="work section" id="projets"><div className="container">
      <div className="section-heading"><div><p className="eyebrow">01 / Portfolio</p><h2>Projets sélectionnés</h2></div>
        <p>Une sélection de concepts et de démonstrations techniques.</p></div>
      <div className="project-grid">{projects.map((project, index) => <article className="project-card" key={project.slug}>
        <Link className="visual-link" href={'/projects/' + project.slug} aria-label={'Découvrir ' + project.name}><ProjectVisual type={project.type}/></Link>
        <div className="project-body"><p className="category">{project.category} <span> / 0{index + 1}</span></p>
          <h3><Link href={'/projects/' + project.slug}>{project.name} <span aria-hidden="true">↗</span></Link></h3>
          <p>{project.summary}</p><div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
        </div>
      </article>)}</div>
    </div></section>
    <section className="section services" id="services"><div className="container">
      <p className="eyebrow">02 / Services</p><h2>Ce que je propose</h2>
      <div className="service-grid">{services.map((service, i) => <article className="service" key={service.title}><span className="service-index">0{i + 1}</span><h3>{service.title}</h3><p>{service.text}</p></article>)}</div>
    </div></section>
    <section className="section about" id="apropos"><div className="container about-grid">
      <div><p className="eyebrow">03 / À propos</p><h2>Une approche centrée sur l’utilisateur.</h2></div>
      <div><p>Développeur web freelance à Kinshasa, je m’intéresse à la rencontre entre design et développement. Je privilégie des interfaces lisibles, une navigation accessible et un code maintenable.</p>
        <h3>Technologies & outils</h3><div className="tags">{['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Astro', 'Git', 'Figma'].map(s => <span key={s}>{s}</span>)}</div>
        <p className="learning">Ce portfolio est développé avec Next.js et TypeScript.</p>
      </div>
    </div></section>
    <section className="contact section" id="contact"><div className="container contact-inner">
      <div><p className="eyebrow">04 / Contact</p><h2>Parlons de votre projet.</h2><p>Un site à créer ou une idée à explorer ? Écrivez-moi.</p></div>
      <div className="contact-actions"><a className="button button-lime" href={'mailto:' + profile.email}>Envoyer un e-mail ↗</a>
        <a className="button button-outline" href={'https://wa.me/' + profile.whatsapp}>WhatsApp ↗</a></div>
    </div></section>
  </main>;
}
