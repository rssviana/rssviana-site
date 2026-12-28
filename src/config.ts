export const SITE = {
  name: 'Ronan Viana',
  title: 'Ronan Viana',
  description:
    'Engenheiro de software, curioso por hardware e redes, fotógrafo hobbista e guitarrista. Diário, projetos e fotos.',
  locale: 'pt-BR',
  year: 2026,
};

export const NAV = [
  { label: 'Início', href: '/', icon: 'inicio' },
  { label: 'Diário', href: '/diario', icon: 'diario' },
  { label: 'Fotos', href: '/fotos', icon: 'fotos' },
  { label: 'Projetos', href: '/projetos', icon: 'projetos' },
  { label: 'Sobre', href: '/sobre', icon: 'sobre' },
  { label: 'Contato', href: '/contato', icon: 'contato' },
] as const;

/** Canais exibidos em Sobre e Contato. Sem e-mail público, por escolha. */
export const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ronan-viana-955255114' },
  { label: 'GitHub', href: 'https://github.com/rssviana' },
];

/**
 * Endpoint do formulário de contato (ex.: Formspree, https://formspree.io/f/xxxx).
 * Sem e-mail público no site: enquanto estiver vazio, o formulário aponta para o LinkedIn.
 */
export const CONTACT_FORM_ENDPOINT = '';

export const FOOTER_LINKS = [
  ...SOCIAL,
  { label: 'RSS', href: '/rss.xml' },
];

/** Diz se um item de navegação está ativo para o pathname atual. */
export function isActive(href: string, pathname: string): boolean {
  const path = pathname.replace(/\/$/, '') || '/';
  if (href === '/') return path === '/';
  return path === href || path.startsWith(`${href}/`);
}
