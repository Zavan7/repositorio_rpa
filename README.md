# Portfólio · Vitor Zavan

Site estático (HTML, CSS e JavaScript puros) hospedado no GitHub Pages, com o mesmo tema visual do **Maestro**: IBM Plex, fundo azul petróleo, acento azul royal e janelas no estilo terminal.

## O que tem no site

- **Hero** com o log simulado de uma execução do Maestro
- **Maestro** em destaque: arquitetura (Django, Celery, Redis, Channels e agente em Go), recursos e decisões técnicas com trade-offs
- **Perfil**: análise, regras de negócio, produto e liderança técnica (em desenvolvimento)
- **Experiência** e formação
- **Projetos**: automações e backend (Blog, Eco) em cards compactos
- **Stack** em três grupos
- Contato, responsivo, com suporte a `prefers-reduced-motion`

## Estrutura

```text
index.html               página única
style.css                tema (tokens iguais aos do Maestro)
script.js                menu, animações e terminal do hero
images/logo-mark.svg     logo do Maestro, usado também como favicon
```

## Rodar localmente

```bash
python3 -m http.server 8000
```

Abra http://localhost:8000.

## Publicação

GitHub Pages a partir da branch principal, pasta raiz. O arquivo `.nojekyll` evita o processamento do Jekyll.
