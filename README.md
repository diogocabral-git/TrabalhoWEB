# GaragemFácil

Website de um stand de automóveis usados, feito para a unidade curricular de Aplicações Web (2026/2027). Permite ver os veículos em destaque, pesquisar, filtrar e ordenar os veículos, consultar a ficha de cada veículo e contactar o stand.

**Grupo:** 2024127714 — Diogo Cabral · 2023132618 — Francisca Manso

**Site publicado:** https://diogocabral-git.github.io/TrabalhoWEB/

## Páginas

- `index.html`: página inicial, com a pesquisa rápida e os veículos em destaque
- `veiculos.html`: lista de veículos com filtros, ordenação e paginação (6 por página)
- `veiculo.html`: detalhe de um veículo (galeria, ficha técnica, favoritos, simulador de crédito e formulário); o carro vem do endereço, ex.: `veiculo.html?id=seat-leon-1-5-tsi`
- `comparar.html`: comparador de dois veículos lado a lado
- `sobre.html`: história, vantagens e equipa do stand
- `contactos.html`: morada, horário, formulário de contacto e mapa

## Estrutura de pastas

```
├── index.html, veiculos.html, veiculo.html, comparar.html, sobre.html, contactos.html
├── css/    style.css (comum) + um ficheiro por página
├── js/     main.js (comum) + um ficheiro por página + formulario.js,
│           modelos.js (marca → modelo), dados-veiculos.js (dados dos carros)
│           cartoes.js (cria os cartões a partir dos dados) e favoritos.js
│           (favoritos guardados no localStorage)
├── img/    favicon, img/veiculos/ (<id>.webp no cartão e <id>-frente/-lateral/
│           -traseira/-interior.webp na galeria), img/equipa/, img/sobre/
└── Esquemas/ esquemas (mockups) em .drawio
```

## Tecnologias

HTML, CSS próprio (sem frameworks, mobile-first) e JavaScript.

## Créditos das imagens

- Fotografias dos veículos (`img/veiculos/`), do stand (`img/sobre/`) e da equipa (`img/equipa/`): fornecidas pelo grupo.
