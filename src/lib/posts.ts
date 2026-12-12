// Publicação escalonada: um artigo só entra no site quando a sua pubDate já passou.
// O workflow de deploy roda todo dia às 7h de Brasília, então basta datar os artigos para o futuro.
// Para ver tudo localmente (inclusive agendados): PREVIEW_AGENDADOS=1 npm run build
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function postsPublicados(filtro?: (p: Post) => boolean): Promise<Post[]> {
  const agora = Date.now();
  const tudo = process.env.PREVIEW_AGENDADOS === '1';
  return (await getCollection('blog'))
    .filter(p => (tudo || p.data.pubDate.valueOf() <= agora) && (!filtro || filtro(p)))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
