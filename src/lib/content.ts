import { getCollection } from 'astro:content';

/** Artigos publicados do Diário, do mais recente ao mais antigo. */
export async function getPosts() {
  const posts = await getCollection('diario', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const TOPIC_LABEL: Record<string, string> = {
  engenharia: 'Engenharia',
  fotografia: 'Fotografia',
  arquitetura: 'Arquitetura',
  notas: 'Notas',
};
