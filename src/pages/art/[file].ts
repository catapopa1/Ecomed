/** The service drawings as static files (see src/components/servicii/artMarkup.ts): /art/<art>-<p|l>.<hash>.svg */
import type { APIRoute, GetStaticPaths } from 'astro';
import { ARTS, artFile } from '../../components/servicii/artMarkup';

export const getStaticPaths = (async () => {
  const files = await Promise.all(ARTS.map((a) => artFile(a.art, a.land)));
  return files.map((f) => ({ params: { file: f.name }, props: { svg: f.svg } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.svg as string, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
