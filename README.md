# GaragemFácil

Website de um stand de automóveis usados, feito para a unidade curricular de Aplicações Web (2026/2027). Permite ver os veículos em destaque, pesquisar, filtrar e ordenar os veículos, consultar a ficha de cada veículo e contactar o stand. Os dados dos carros estão numa base de dados SQLite lida no browser, e há modo escuro, favoritos, comparador e simulador de crédito.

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
├── css/    style.css (comum, com o modo escuro) + um ficheiro por página
├── js/     main.js (menu) e tema.js (modo escuro), comuns a todas as páginas
│           bd.js (abre a base de dados e cria a lista VEICULOS)
│           cartoes.js (cria os cartões), favoritos.js (localStorage),
│           modelos.js (marca → modelo), formulario.js (validação)
│           + um ficheiro por página (inicio, veiculos, veiculo, comparar)
│           vendor/ biblioteca sql.js (SQLite em WebAssembly)
├── bd/     garagemfacil.db (base de dados) e garagemfacil.sql (esquema e dados)
├── img/    favicon, img/veiculos/ (<id>.webp no cartão e <id>-frente/-lateral/
│           -traseira/-interior.webp na galeria), img/equipa/, img/sobre/
└── Esquemas/ esquemas (mockups e base de dados) em .drawio
```

## Base de dados

SQLite com 6 tabelas: `marcas`, `modelos`, `veiculos`, `equipamentos`, `fotos` e `mensagens` (esquema em `Esquemas/base_de_dados.drawio`).
O ficheiro `bd/garagemfacil.db` é aberto no browser pela biblioteca [sql.js](https://sql.js.org/) e lido com consultas SQL (`js/bd.js`).

- **Ver o site no computador:** o browser só deixa abrir a base de dados com o site num servidor. No VS Code, usa a extensão **Live Server** (botão "Go Live"); com duplo clique no `.html` os carros não aparecem.
- **Alterar os dados:** edita o `bd/garagemfacil.sql` e volta a gerar a base de dados com `sqlite3 bd/garagemfacil.db < bd/garagemfacil.sql` (apaga primeiro o `.db` antigo), ou edita o `.db` diretamente com o [DB Browser for SQLite](https://sqlitebrowser.org/).

## Tecnologias

HTML, CSS próprio (sem frameworks, mobile-first), JavaScript e SQLite (sql.js).

## Créditos

- Fotografias dos veículos (`img/veiculos/`), do stand (`img/sobre/`) e da equipa (`img/equipa/`): fornecidas pelo grupo.
- Biblioteca [sql.js](https://github.com/sql-js/sql.js) (`js/vendor/`), licença MIT.
