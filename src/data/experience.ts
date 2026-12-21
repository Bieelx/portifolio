// Textos (cargo, time, período, descrição) no i18n em `experience.<id>`.

export type Experience = { id: string; company: string; current?: boolean };

export const experiences: Experience[] = [
  { id: 'claro-pleno', company: 'Claro', current: true },
  { id: 'claro-estagio', company: 'Claro' },
  { id: 'csn', company: 'CSN' },
];

export const skills = ['React', 'TypeScript', 'React Native', 'Flutter', 'Shopify', 'Node.js', 'Python', 'SQL', 'Firebase', 'Supabase'];

export const certifications: { name: string; issuer: string }[] = [
  { name: 'Claude 101', issuer: 'Anthropic' },
  { name: 'Claude Code 101', issuer: 'Anthropic' },
  { name: 'Building with the Claude API', issuer: 'Anthropic' },
  { name: 'UX Design', issuer: 'FIAP Nano' },
  { name: 'AWS Cloud Practitioner Essentials', issuer: 'AWS' },
  { name: 'Python', issuer: 'FIAP Nano' },
  { name: 'Python com Orientação a Objetos', issuer: 'Alura' },
  { name: 'UiPath Avançado', issuer: 'Practia' },
];
