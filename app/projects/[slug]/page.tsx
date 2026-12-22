import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { projects, profile } from '../../../lib/content';
import { ProjectVisual } from '../../../components/ProjectVisual';

export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  return { title: project ? project.name + ' — LMV Digital' : 'Projet introuvable', description: project?.summary };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  return <main id="contenu" className="case-page"><div className="container">
    <Link className="back-link" href="/#projets">← Tous les projets</Link>
    <p className="eyebrow">Projet de démonstration / {project.category}</p>
    <h1>{project.name}</h1><p className="case-summary">{project.summary}</p>
    <ProjectVisual type={project.type}/>
    <div className="case-details"><div><h2>Le concept</h2><p>{project.description}</p></div>
      <div><h3>Points abordés</h3><ul>{project.focus.map(f => <li key={f}>{f}</li>)}</ul>
        <div className="tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div></div>
    <a className="button button-dark" href={'mailto:' + profile.email + '?subject=' + encodeURIComponent('Projet web — ' + project.name)}>Discuter d’un projet ↗</a>
  </div></main>;
}
