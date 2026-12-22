# Portfólio · Vitor Zavan

Site estático (HTML, CSS e JavaScript puros) hospedado no GitHub Pages. Identidade visual: IBM Plex, fundo azul petróleo, acento azul royal e detalhes de terminal.

## O que tem no site

- **Hero** pessoal com cargo rotativo e um fluxo de RPA animado em canvas: dados (CRM, Excel, SQL, Web) passam pelo robô e pelas regras de negócio e saem como relatório, banco ou alerta, com retentativa em laranja. Reage ao mouse e respeita `prefers-reduced-motion`
- **Sobre**: perfil analítico, regras de negócio, visão de produto e liderança técnica (em desenvolvimento)
- **Experiência** e formação
- **Projetos**: Maestro como card de destaque, automações e backend
- **Skills** em três grupos
- Contato e versão responsiva

## Estrutura

```text
index.html               página única
style.css                tema
script.js                menu, animações, cargo rotativo e canvas do hero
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
