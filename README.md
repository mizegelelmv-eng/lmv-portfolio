# LMV Digital

Portfolio de LMV Mizegele, développé avec Next.js, React et TypeScript.

## Démarrage

Installez Node.js 20.9 ou supérieur, puis lancez `npm install` et `npm run dev`. Le site est accessible à http://localhost:3000.

## Personnalisation

Les coordonnées, projets de démonstration et services se trouvent dans `lib/content.ts`. Les illustrations des projets sont dans `components/ProjectVisual.tsx` et la sculpture dans `public/sculpture.svg`.

## Vérification

Exécutez `npm run build` pour générer le site statique dans `out/`. Pour reproduire le chemin GitHub Pages, définissez `GITHUB_PAGES=true` avant la compilation.

## Déploiement

Le workflow GitHub Actions publie le site sur GitHub Pages à chaque mise à jour de `main`. Dans les paramètres Pages du dépôt, sélectionnez GitHub Actions comme source.
