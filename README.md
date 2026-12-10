# GaragemFácil

Website de um stand de automóveis usados, feito para a unidade curricular de Aplicações Web (2026/2027). Permite ver os veículos em destaque, pesquisar e filtrar por marca, combustível, ano e preço, consultar a ficha de cada veículo e contactar o stand.

**Grupo:** 00000 — Nome Apelido · 00000 — Nome Apelido

**Site publicado:** https://diogocabral-git.github.io/TrabalhoWEB/

## Páginas

- `index.html`: página inicial, com a pesquisa rápida e os veículos em destaque
- `veiculos.html`: lista de veículos com filtros
- `veiculo.html`: detalhe de um veículo (galeria, ficha técnica e formulário); o carro vem do endereço, ex.: `veiculo.html?id=seat-leon-1-5-tsi`
- `sobre.html`: história, vantagens e equipa do stand
- `contactos.html`: morada, horário, formulário de contacto e mapa

## Estrutura de pastas

```
├── index.html, veiculos.html, veiculo.html, sobre.html, contactos.html
├── css/    style.css (comum) + um ficheiro por página
├── js/     main.js (comum) + um ficheiro por página + formulario.js,
│           modelos.js (marca → modelo) e dados-veiculos.js (dados dos carros)
├── img/    favicon, img/veiculos/ (<id>.webp no cartão e <id>-frente/-lateral/
│           -traseira/-interior.webp na galeria), img/equipa/, img/sobre/
└── Esquemas/ esquemas (mockups) em .drawio
```

## Tecnologias

HTML, CSS próprio (sem frameworks, mobile-first) e JavaScript.

## Créditos das imagens

- Avatares da equipa (`img/equipa/`): estilo "Notionists" de Zoish, gerados com [DiceBear](https://www.dicebear.com/), licença CC0 1.0.
