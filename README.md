# Portfólio · Vitor Zavan

Site estático (HTML, CSS e JavaScript puros) hospedado no GitHub Pages. Identidade visual: IBM Plex, fundo azul petróleo, acento azul royal e detalhes de terminal.

## O que tem no site

Visual futurista contínuo do início ao fim: fundo com grade e brilhos fixos, cartões de vidro com brilho que segue o mouse, títulos em gradiente e seções numeradas (`01 // skills`).

- **Hero** pessoal com cargo rotativo e um fluxo de RPA animado em canvas: dados (CRM, Excel, SQL, Web) passam pelo robô e pelas regras de negócio e saem como relatório, banco ou alerta, com retentativa em laranja
- **01 Skills**: três frentes, RPA e automação, web e backend e liderança técnica (em desenvolvimento)
- **02 Sobre**: bio objetiva, princípios de trabalho e painel com abas (RPA, Django, FastAPI, IA, Liderança) mostrando o que faço, como faço na prática e onde isso aparece
- **03 Experiência**: linha do tempo com a frente de cada experiência
- **04 Projetos**: Maestro em destaque e filtro por frente (rpa, web, liderança)
- **05 Contato**, versão responsiva e suporte a `prefers-reduced-motion`

## Estrutura

```text
index.html               página única
style.css                tema
script.js                menu, animações, filtro, brilho dos cartões e canvas do hero
images/vz-mark.svg       monograma pessoal, usado também como favicon
images/logo-mark.svg     logo do Maestro
```

## Rodar localmente

```bash
python3 -m http.server 8000
```

Abra http://localhost:8000.

## Publicação

GitHub Pages a partir da branch principal, pasta raiz. O arquivo `.nojekyll` evita o processamento do Jekyll.
