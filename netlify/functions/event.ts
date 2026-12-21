import { projects } from '../../src/data/projects.ts';

const slugs = projects.map(p => p.slug);

// Só registra valores conhecidos. Nenhum endereço, assunto ou texto de mensagem.
export default async function event(request: Request) {
  if (request.method !== 'POST') return new Response(null, { status: 405 });
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const page = searchParams.get('page');
  const target = searchParams.get('target');
  if (!page || !['home', ...slugs].includes(page) ||
      !(action === 'email' || action === 'linkedin' || (action === 'project' && target && target !== page && slugs.includes(target)))) {
    return new Response(null, { status: 400 });
  }
  console.log(JSON.stringify({ action, page, target: action === 'project' ? target : undefined }));
  return new Response(null, { status: 204 });
}
