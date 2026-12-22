# Portfólio · Vitor Zavan

Site estático (HTML, CSS e JavaScript puros) hospedado no GitHub Pages, com o mesmo tema visual do **Maestro**: IBM Plex, fundo azul petróleo, acento azul royal e janelas no estilo terminal.

## O que tem no site

- **Hero** com o log simulado de uma execução do Maestro
- **Maestro** em destaque: arquitetura (Django, Celery, Redis, Channels e agente em Go), recursos e decisões técnicas com trade-offs
- **Automações** com filtro por ferramenta e tema, seção de **backend** (Blog, E-commerce, Eco) e atividade recente puxada ao vivo da API pública do GitHub
- **Perfil além do código**: perfil analítico, regras de negócio, visão de produto e liderança técnica (em desenvolvimento), com a trilha de estudo
- **Stack**, **experiência** e princípios de engenharia
- Contato, responsivo, com suporte a `prefers-reduced-motion`

## Estrutura

```text
index.html               página única
style.css                tema (tokens iguais aos do Maestro)
script.js                menu, animações, filtro e API do GitHub
images/logo-mark.svg     logo do Maestro, usado também como favicon
```

## Rodar localmente

```bash
python3 -m http.server 8000
```

Abra http://localhost:8000.

## Publicação

GitHub Pages a partir da branch principal, pasta raiz. O arquivo `.nojekyll` evita o processamento do Jekyll.
