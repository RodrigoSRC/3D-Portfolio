# Rodrigo Simões · Editor Essencial

Portfólio full stack em português e inglês, com cases profissionais, desafios técnicos, serviços e currículos.

```sh
npm install
npm run dev
npm test
npm run lint
npm run build
```

- `/pt` e `/en`: home; `/pt/cases/resumable-registration` e equivalente em inglês: exemplo de case.
- `src/content/pt.js` e `en.js`: traduções e conteúdo. Os slugs permanecem iguais nos dois idiomas.
- `public/cv/`: PDFs fornecidos pelo autor; download principal acompanha o idioma, com ambas as versões disponíveis.
- `src/portfolio/`: interface e diagramas em HTML/CSS, sem dependência de WebGL na renderização.
- `vercel.json`: rewrites para acesso direto às páginas, sem interceptar os arquivos dos currículos.

O rascunho reúne quatro cases em destaque e dois complementares, em PT/EN. Os relatos profissionais usam descrições de alto nível e atribuição genérica à contribuição em equipe; as ilustrações são conceituais. Isso não constitui autorização jurídica para divulgação. Histórico profissional e PDFs mantêm identificação da empresa; os PDFs originais precisam de revisão antes de qualquer publicação. O contrato e seu link de acesso não integram o repositório.

Os desafios técnicos incluem BeTalent, Vituax, Devnology, Gipyware, AeroScan e Cercle, com descrições e stacks conferidas nos repositórios públicos. Vituax aponta para a branch `release`; Cercle aponta para `feat/resale-cancel-order-item`, onde estão as implementações de listagem e devolução. Não há demos anunciadas para esses desafios. Barber Pro não integra a seleção atual.
