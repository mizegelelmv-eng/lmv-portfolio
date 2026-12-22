'use client';
import Link from 'next/link';
import { profile } from '../lib/content';

export function Brand() {
  return <Link href="/" className="brand" aria-label="LMV Digital, accueil"><span className="brand-icon">L<span>.</span></span><span>LMV <b>Digital</b></span></Link>;
}
export function Header() {
  const links = <><Link href="/#projets">Projets</Link><Link href="/#services">Services</Link><Link href="/#apropos">À propos</Link></>;
  return <header className="header"><div className="container header-inner">
    <Brand /><nav className="desktop-nav" aria-label="Navigation principale">{links}</nav>
    <Link className="header-cta" href="/#contact">Contact <span aria-hidden="true">↗</span></Link>
    <details className="mobile-nav" onClick={event => { if ((event.target as HTMLElement).closest('a')) event.currentTarget.open = false; }} onKeyDown={event => { if (event.key === 'Escape') { event.currentTarget.open = false; event.currentTarget.querySelector('summary')?.focus(); } }}><summary>Menu</summary><nav aria-label="Navigation mobile">{links}<Link href="/#contact">Contact</Link></nav></details>
  </div></header>;
}
export function Footer() {
  return <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} {profile.name}</span>
    <div><a href={profile.github}>GitHub ↗</a><a href={profile.linkedin}>LinkedIn ↗</a></div></div></footer>;
}
