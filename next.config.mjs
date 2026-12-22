const basePath = process.env.GITHUB_PAGES === 'true' ? '/lmv-portfolio' : '';
export default {
  output: 'export',
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};
