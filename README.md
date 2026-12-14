# Portfólio · Mateus Möller

Site pessoal feito com React, Vite, Framer Motion e Lenis (rolagem suave).

No ar: https://mateus-moller.vercel.app

## Publicar

Cada envio (`git push`) para a branch `main` publica o site automaticamente na Vercel.

## Rodar no computador

```powershell
npm install
npm run dev
```

Abra http://localhost:5173.

## Gerar a versão final

```powershell
npm run build
```

Os arquivos prontos ficam na pasta `dist/`, que pode ir para GitHub Pages, Vercel ou Netlify.

## Onde editar

- Textos, projetos, experiências e competências: `src/data.ts`
- Cores, fontes e layout: `src/styles.css` (as cores ficam no topo, em `:root`)
- Foto e currículo: `public/avatar.jpg` e `public/curriculo-mateus-moller.pdf`
