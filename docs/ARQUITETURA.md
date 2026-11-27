# Davi Bot Site & Painel PWA — Arquitetura & Documentação

> Documento em Markdown (compatível com Obsidian e agentes de IA).

## 1. Visão Geral
- **Nome:** Davi Bot YT (`davi-bot-site`)
- **Tipo:** Landing Page + Painel Demo/PWA de estúdio autônomo com IA (cortes para YouTube Shorts, legendas Whisper e geração de thumbnails).
- **Stack:** HTML5, Tailwind CSS, JavaScript, PWA (`painel/assets/manifest.json`, `painel/assets/sw.js`), Vercel (`vercel.json`).

## 2. Estrutura do Projeto
- `index.html`: Landing page principal (`https://davi-bot-site.vercel.app`).
- `painel/index.html`: Painel web/PWA (`https://davi-bot-site.vercel.app/painel/`).
- `painel/assets/`: Ícones, fontes, áudio dublado, legendas, `manifest.json` e `sw.js`.
- `painel/backgrounds/`: Imagens de fundo categorizadas (`bg_fut.jpg`, `bg_gamer.png`, `bg_casal.jpg`, etc.).
- `assets/videos/`: Vídeos teaser de demonstração e `davi_bot_instalador.zip`.
- `privacidade.html`, `termos.html`, `robots.txt`, `sitemap.xml`, `vercel.json`.

## 3. Regras para IA
1. **Separar Landing e Painel:** Mudanças comerciais/SEO ficam em `index.html`; mudanças interativas/PWA ficam em `painel/`.
2. **Manter Cache/PWA Sãos:** Ao alterar assets ou rotas do painel, atualizar `painel/assets/sw.js` e conferir `painel/assets/manifest.json`.
3. **Integridade de Rotas:** Conferir `vercel.json` ao adicionar páginas novas.
