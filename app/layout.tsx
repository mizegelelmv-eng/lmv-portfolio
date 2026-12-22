import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Header, Footer } from '../components/Shell';

export const metadata: Metadata = {
  title: 'LMV Digital — Développeur web freelance',
  description: 'Portfolio de LMV Mizegele, développeur web freelance à Kinshasa. Découvrez mes projets, services et compétences.',
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="fr"><body><a className="skip" href="#contenu">Aller au contenu</a><Header />{children}<Footer /></body></html>;
}
