# Editor Essencial Implementation Plan

> **For agentic workers:** Execute inline by default with superpowers:executing-plans. Use sub-agent workflows only when the user explicitly invokes a sub-agent skill. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Entregar portfólio local Editor Essencial com dois públicos, PT/EN, currículos e cases públicos sem WebGL.

**Architecture:** Dicionários PT/EN alimentam home e páginas de case. React Router mantém URLs e troca de idioma; HTML semântico/CSS substituem cenas e animações da interface antiga.

**Tech Stack:** React 18, Vite 6, React Router 7, CSS e Node test runner, sem dependências novas.

## Global Constraints

- Sem push ou publicação.
- Sem código, telas, dados ou métricas internas da Gipyware.
- Sem demos inventadas ou promessas de resultados sem evidência.
- WhatsApp confirmado: +55 21 99031-2932.

---

### 1. Conteúdo e regras de idioma

Files: `src/content/{pt,en,index}.js`, `tests/portfolio.test.mjs`, `public/cv/*.pdf`.

- [x] Criar teste para `getLocale('/en/cases/resumable-registration') === 'en'` e `getAlternatePath('/pt/cases/resumable-registration#approach', 'en') === '/en/cases/resumable-registration#approach'`.
- [x] Executar `node --test tests/portfolio.test.mjs`; confirmar falha com módulo ainda ausente.
- [x] Criar dicionários com mesmo esquema e helper: `path.replace(/^\/(pt|en)(?=\/|#|$)/, '/' + locale)`; copiar os dois PDFs fornecidos.
- [x] Validar mesma estrutura de tradução, slugs, links, ausência de Barber nos destaques e assinatura `%PDF` dos downloads.

### 2. Interface e páginas

Files: `src/App.jsx`, `src/main.jsx`, `src/index.css`, `src/portfolio/*.jsx`, `index.html`, `public/favicon.svg`, `vercel.json`.

- [x] Montar layout semântico com `Link`/âncoras, terminal `<pre>`, cases com diagramas, experiência, PDFs, serviços e contato.
- [x] Implementar seleção de case pela URL, página 404 e retorno à home; preservar idioma/case/âncora na troca PT/EN.
- [x] Aplicar estilo grafite/lilás/azul/verde, foco visível, menu mobile nativo e reduced motion.
- [x] Ajustar metadados por idioma/página, favicon e rewrite SPA na Vercel, preservando arquivos estáticos.

### 3. Verificação e entrega local

- [x] Executar `node --test tests/portfolio.test.mjs`, `npm run build` e lint da nova interface.
- [x] Inspecionar home/case, idioma, links dos PDFs e navegação no navegador em desktop, 390px e 320px.
- [x] Conferir ausência de Canvas e de módulos Three.js no bundle ativo. Revisar diff e registrar uma única implementação local, sem push.

## Resultado verificado

- `npm test`: 3 testes passaram.
- `npm run lint`: sem erros ou avisos.
- `npm run build`: concluído; bundle JavaScript de aproximadamente 68,5 kB gzip, sem Three.js.
- Navegador: home e case PT/EN, preservação do case e da âncora, menu mobile, PDF por idioma e ausência de canvas; sem overflow em 320 e 390 px.
- Nenhum push ou deploy executado.

## Atualização da composição

- Quatro destaques: cadastro retomável, migração de classificações, recuperação de checkout e Just Cold Air.
- Dois cases complementares: importação/exportação e mensageria.
- Relatos de alto nível, sem atribuição do empregador nos cases; preservar contribuição em equipe. Histórico e currículos não estão integralmente anonimizados.
- Status: rascunho local para revisão, sem aprovação jurídica presumida, push ou deploy.
- Verificação: 4 testes, lint e build passaram; quatro cards principais e dois complementares, sem overflow em 390px; página de migração traduzida e navegável.
