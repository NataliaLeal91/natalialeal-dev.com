import es from './es.json';
import en from './en.json';
import links from './links.json';

export type Lang = 'es' | 'en';
export type Content = typeof es;

export const LANGS: readonly Lang[] = ['es', 'en'];

// Typed as Content so en.json must keep the same shape as es.json.
export const content: Record<Lang, Content> = { es, en };

export { links };
