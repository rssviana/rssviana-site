# rssviana-site

Site pessoal do Ronan Viana: Diário, Fotos, Projetos, Sobre e Contato.

**Stack:** Astro 7 + TypeScript + Tailwind CSS v4, com tokens do Material Design 3 (`src/styles/global.css`).

```bash
nvm use          # Node 24 (Astro 7 pede >= 22.23)
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + build estático em dist/
```

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| Artigos do Diário | `src/content/diario/*.md` (frontmatter: `title`, `date`, `topic`, `excerpt`, `draft`) |
| Fotos | `src/data/fotos.json` + arquivos em `public/images/` |
| Projetos e experimentos | `src/data/projetos.json` |
| E-mail, redes, navegação | `src/config.ts` |
| Tokens M3 (cores, tipografia, raios, espaçamentos) | `src/styles/global.css` |
| Shell (sidebar, header mobile, aurora, rodapé) | `src/layouts/BaseLayout.astro` + `src/components/` |

Imagens que ainda não existem em `public/images/` aparecem como placeholder tonal.
