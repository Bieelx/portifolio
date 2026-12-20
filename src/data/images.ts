// A primeira imagem do case é a capa. Quando há registros, eles formam a galeria.
const files = import.meta.glob<string>(['../img/cases/*/*.webp', '../../docs/registros/*/*.webp'], {
  eager: true,
  import: 'default',
});

const paths = Object.keys(files).sort();

export const imagesFor = (slug: string): string[] => {
  const originals = paths.filter((path) => path.includes(`/cases/${slug}/`));
  const records = paths.filter((path) => path.includes(`/registros/${slug}/`));
  return (records.length ? [...originals.slice(0, 1), ...records] : originals).map((path) => files[path]);
};
