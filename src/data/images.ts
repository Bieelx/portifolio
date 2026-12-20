// Imagens por case em src/img/cases/<slug>/NN.webp. Ordem por nome; a primeira é a capa.
const files = import.meta.glob<string>('../img/cases/*/*.webp', { eager: true, import: 'default' });

export const imagesFor = (slug: string): string[] =>
  Object.keys(files)
    .filter((path) => path.includes(`/cases/${slug}/`))
    .sort()
    .map((path) => files[path]);
