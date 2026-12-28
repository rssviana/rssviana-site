// @ts-check
import { defineHastPlugin } from 'satteri';

/**
 * Plugin do Sätteri (processador de Markdown do Astro 7): envolve a primeira
 * letra do primeiro parágrafo do artigo em <span class="initial">, para a
 * capitular ter tamanho fixo (o ::first-letter do CSS não aceita largura/altura).
 * É uma factory: roda uma vez por documento, então o "já fiz" é por artigo.
 */
export default function initialPlugin() {
  let done = false;
  return defineHastPlugin({
    name: 'initial',
    element: {
      filter: ['p'],
      visit(node, ctx) {
        if (done) return;
        if (ctx.parent(node)?.type !== 'root') return;
        done = true;

        const [first, ...rest] = node.children;
        if (!first || first.type !== 'text') return;
        const text = first.value.trimStart();
        if (!text) return;
        const [letter] = text;

        return {
          ...node,
          children: [
            {
              type: 'element',
              tagName: 'span',
              properties: { className: ['initial'] },
              children: [{ type: 'text', value: letter }],
            },
            { type: 'text', value: text.slice(letter.length) },
            ...rest,
          ],
        };
      },
    },
  });
}
