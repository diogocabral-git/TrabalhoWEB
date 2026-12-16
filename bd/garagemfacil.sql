-- ==========================================================
-- GaragemFácil · Base de dados (SQLite)
-- Esquema das tabelas e dados iniciais do stand.
-- Para gerar o ficheiro garagemfacil.db:  sqlite3 garagemfacil.db < garagemfacil.sql
-- ==========================================================

-- Liga a verificação das chaves estrangeiras (no SQLite vem desligada)
PRAGMA foreign_keys = ON;

-- Marcas de automóveis (ex.: BMW, Renault)
CREATE TABLE marcas (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  nome  TEXT NOT NULL UNIQUE
);

-- Modelos de cada marca (ex.: Clio, Mégane). Relação 1:N com marcas
CREATE TABLE modelos (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  marca_id  INTEGER NOT NULL REFERENCES marcas(id),
  nome      TEXT NOT NULL,
  slug      TEXT NOT NULL UNIQUE          -- valor usado nos filtros (ex.: "megane")
);

-- Veículos à venda. Relação 1:N com modelos
CREATE TABLE veiculos (
  id           TEXT PRIMARY KEY,          -- ex.: "renault-clio-1-0-tce" (também é o nome das fotos)
  modelo_id    INTEGER NOT NULL REFERENCES modelos(id),
  versao       TEXT NOT NULL,
  ano          INTEGER NOT NULL CHECK (ano BETWEEN 1990 AND 2030),
  km           INTEGER NOT NULL CHECK (km >= 0),
  combustivel  TEXT NOT NULL CHECK (combustivel IN ('Gasolina','Gasóleo','Híbrido','Elétrico')),
  caixa        TEXT NOT NULL,
  preco        INTEGER NOT NULL CHECK (preco > 0),   -- em euros
  potencia     TEXT,
  cilindrada   TEXT,
  portas       INTEGER,
  lugares      INTEGER,
  cor          TEXT,
  descricao    TEXT,
  destaque     INTEGER NOT NULL DEFAULT 0, -- 1 = aparece nos destaques do Início
  reservado    INTEGER NOT NULL DEFAULT 0  -- 1 = mostra a etiqueta "Reservado"
);

-- Equipamento de cada veículo (uma linha por item). Relação 1:N com veiculos
CREATE TABLE equipamentos (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  veiculo_id  TEXT NOT NULL REFERENCES veiculos(id) ON DELETE CASCADE,
  descricao   TEXT NOT NULL
);

-- Fotografias de cada veículo: a do cartão (listagens e comparador) e as 4 da galeria. Relação 1:N com veiculos
CREATE TABLE fotos (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  veiculo_id  TEXT NOT NULL REFERENCES veiculos(id) ON DELETE CASCADE,
  vista       TEXT NOT NULL CHECK (vista IN ('cartao','frente','lateral','traseira','interior')),
  ficheiro    TEXT NOT NULL,               -- caminho relativo, ex.: img/veiculos/<id>-frente.webp
  -- ("ordem" 0 é a foto do cartão; 1 a 4 são as vistas da galeria)
  ordem       INTEGER NOT NULL
);

-- Mensagens enviadas pelos formulários de contacto.
-- veiculo_id fica vazio (NULL) quando a mensagem vem da página Contactos. Relação 0..1:N com veiculos
CREATE TABLE mensagens (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  veiculo_id  TEXT REFERENCES veiculos(id) ON DELETE SET NULL,
  nome        TEXT NOT NULL,
  email       TEXT NOT NULL,
  telefone    TEXT,
  assunto     TEXT,
  mensagem    TEXT NOT NULL,
  data_envio  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------- Dados iniciais ----------

-- Marcas
INSERT INTO marcas (id, nome) VALUES (1, 'BMW');
INSERT INTO marcas (id, nome) VALUES (2, 'Mercedes-Benz');
INSERT INTO marcas (id, nome) VALUES (3, 'Peugeot');
INSERT INTO marcas (id, nome) VALUES (4, 'Renault');
INSERT INTO marcas (id, nome) VALUES (5, 'Seat');
INSERT INTO marcas (id, nome) VALUES (6, 'Tesla');
INSERT INTO marcas (id, nome) VALUES (7, 'Toyota');
INSERT INTO marcas (id, nome) VALUES (8, 'Volkswagen');

-- Modelos (marca_id aponta para a tabela marcas)
INSERT INTO modelos (id, marca_id, nome, slug) VALUES (1, 1, 'Série 1', 'serie-1');
INSERT INTO modelos (id, marca_id, nome, slug) VALUES (2, 2, 'Classe A', 'classe-a');
INSERT INTO modelos (id, marca_id, nome, slug) VALUES (3, 3, '208', '208');
INSERT INTO modelos (id, marca_id, nome, slug) VALUES (4, 4, 'Clio', 'clio');
INSERT INTO modelos (id, marca_id, nome, slug) VALUES (5, 4, 'Mégane', 'megane');
INSERT INTO modelos (id, marca_id, nome, slug) VALUES (6, 5, 'Leon', 'leon');
INSERT INTO modelos (id, marca_id, nome, slug) VALUES (7, 6, 'Model 3', 'model-3');
INSERT INTO modelos (id, marca_id, nome, slug) VALUES (8, 7, 'C-HR', 'c-hr');
INSERT INTO modelos (id, marca_id, nome, slug) VALUES (9, 7, 'Yaris', 'yaris');
INSERT INTO modelos (id, marca_id, nome, slug) VALUES (10, 8, 'Golf', 'golf');

-- Veículos (modelo_id aponta para a tabela modelos)
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('volkswagen-golf-1-6-tdi', 10, '1.6 TDI Confortline', 2018, 120000, 'Gasóleo', 'Manual, 5 velocidades', 13900, '115 cv', '1598 cm³', 5, 5, 'Bege', 'Volkswagen Golf económico e muito bem conservado, ideal para quem faz muitos quilómetros. Revisões em dia e garantia de 18 meses.', 1, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('renault-clio-1-0-tce', 4, '1.0 TCe Intens', 2021, 38500, 'Gasolina', 'Manual, 5 velocidades', 15900, '90 cv', '999 cm³', 5, 5, 'Vermelho', 'Renault Clio com poucos quilómetros e um único dono. Prático na cidade, económico e com o equipamento mais pedido.', 1, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('bmw-serie-1-116d', 1, '116d Line Sport', 2018, 115000, 'Gasóleo', 'Manual, 6 velocidades', 17900, '116 cv', '1496 cm³', 5, 5, 'Preto', 'BMW Série 1 com tração traseira e consumos baixos. Interior desportivo em bom estado e livro de revisões completo.', 1, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('peugeot-208-e-208', 3, 'e-208 Allure', 2022, 21000, 'Elétrico', 'Automática', 22900, '136 cv', 'Bateria de 50 kWh', 5, 5, 'Azul', 'Peugeot e-208 100% elétrico, com cerca de 340 km de autonomia. Carregamento rápido e quadrante digital 3D.', 1, 1);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('toyota-yaris-hybrid', 9, 'Hybrid Comfort', 2020, 55000, 'Híbrido', 'Automática', 16400, '116 cv', '1490 cm³', 5, 5, 'Branco', 'Toyota Yaris híbrido com consumos muito baixos na cidade. Fiável, fácil de conduzir e com garantia de 18 meses.', 1, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('seat-leon-1-5-tsi', 6, '1.5 TSI Style', 2020, 63000, 'Gasolina', 'Manual, 6 velocidades', 16900, '130 cv', '1498 cm³', 5, 5, 'Azul', 'Seat Leon da nova geração, espaçoso e bem equipado. Motor a gasolina suave e económico.', 1, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('peugeot-208-1-5-bluehdi', 3, '1.5 BlueHDi Active', 2020, 62000, 'Gasóleo', 'Manual, 6 velocidades', 14750, '100 cv', '1499 cm³', 5, 5, 'Cinzento', 'Peugeot 208 a gasóleo com consumos na ordem dos 4 litros. Bom para estrada e cidade, com revisões na marca.', 0, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('bmw-serie-1-118d', 1, '118d Line Sport', 2019, 89000, 'Gasóleo', 'Automática, 8 velocidades', 21900, '150 cv', '1995 cm³', 5, 5, 'Branco', 'BMW Série 1 com caixa automática de 8 velocidades. Motor potente e económico, com interior desportivo.', 0, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('toyota-yaris-1-5-hybrid', 9, '1.5 Hybrid Comfort', 2022, 21000, 'Híbrido', 'Automática', 19500, '116 cv', '1490 cm³', 5, 5, 'Cinzento prata', 'Toyota Yaris da geração mais recente, quase novo. Híbrido com consumos baixos e muitos sistemas de segurança.', 0, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('tesla-model-3-standard', 7, 'Standard Range Plus', 2021, 45000, 'Elétrico', 'Automática', 31900, '283 cv', 'Bateria de 55 kWh', 4, 5, 'Branco', 'Tesla Model 3 com cerca de 440 km de autonomia e acesso à rede de Superchargers. Atualizações de software pela internet.', 0, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('mercedes-benz-classe-a-180', 2, '180 Style', 2020, 54000, 'Gasolina', 'Automática, 7 velocidades', 24500, '136 cv', '1332 cm³', 5, 5, 'Cinzento', 'Mercedes Classe A com o sistema MBUX e caixa automática. Confortável, silencioso e muito bem equipado.', 0, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('renault-megane-1-5-dci', 5, '1.5 dCi Zen', 2017, 135000, 'Gasóleo', 'Manual, 6 velocidades', 10900, '110 cv', '1461 cm³', 5, 5, 'Azul', 'Renault Mégane espaçoso e económico, ideal como carro de família. Revisões feitas e pneus novos.', 0, 0);
INSERT INTO veiculos (id, modelo_id, versao, ano, km, combustivel, caixa, preco, potencia, cilindrada, portas, lugares, cor, descricao, destaque, reservado) VALUES ('toyota-c-hr-1-8-hybrid', 8, '1.8 Hybrid Exclusive', 2019, 76000, 'Híbrido', 'Automática', 20900, '122 cv', '1798 cm³', 5, 5, 'Azul', 'Toyota C-HR híbrido com um design diferente e posição de condução elevada. Consumos baixos e muito fiável.', 0, 0);

-- Equipamento de cada veículo
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('volkswagen-golf-1-6-tdi', 'Ar condicionado automático');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('volkswagen-golf-1-6-tdi', 'Sensores de estacionamento');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('volkswagen-golf-1-6-tdi', 'Cruise control');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('volkswagen-golf-1-6-tdi', 'Apple CarPlay e Android Auto');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('volkswagen-golf-1-6-tdi', 'Bluetooth');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('volkswagen-golf-1-6-tdi', 'Jantes de liga leve 16"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-clio-1-0-tce', 'Ar condicionado automático');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-clio-1-0-tce', 'Ecrã tátil de 7"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-clio-1-0-tce', 'Câmara de marcha-atrás');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-clio-1-0-tce', 'Faróis LED');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-clio-1-0-tce', 'Cruise control');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-clio-1-0-tce', 'Jantes de liga leve 16"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-116d', 'Ar condicionado automático');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-116d', 'Sistema de navegação');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-116d', 'Bancos desportivos');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-116d', 'Sensores de estacionamento');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-116d', 'Bluetooth');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-116d', 'Jantes de liga leve 17"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-e-208', 'Quadrante digital 3D');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-e-208', 'Carregamento rápido');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-e-208', 'Câmara de marcha-atrás');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-e-208', 'Ar condicionado automático');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-e-208', 'Apple CarPlay e Android Auto');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-e-208', 'Faróis LED');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-hybrid', 'Ar condicionado automático');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-hybrid', 'Câmara de marcha-atrás');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-hybrid', 'Cruise control adaptativo');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-hybrid', 'Ecrã tátil');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-hybrid', 'Bluetooth');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-hybrid', 'Faróis LED');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('seat-leon-1-5-tsi', 'Ar condicionado bizona');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('seat-leon-1-5-tsi', 'Ecrã tátil de 10"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('seat-leon-1-5-tsi', 'Faróis LED');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('seat-leon-1-5-tsi', 'Sensores de estacionamento');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('seat-leon-1-5-tsi', 'Apple CarPlay e Android Auto');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('seat-leon-1-5-tsi', 'Jantes de liga leve 17"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-1-5-bluehdi', 'Ar condicionado');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-1-5-bluehdi', 'Ecrã tátil');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-1-5-bluehdi', 'Cruise control');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-1-5-bluehdi', 'Sensores de estacionamento traseiros');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-1-5-bluehdi', 'Bluetooth');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('peugeot-208-1-5-bluehdi', 'Faróis LED');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-118d', 'Caixa automática Steptronic');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-118d', 'Sistema de navegação');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-118d', 'Bancos desportivos');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-118d', 'Sensores de estacionamento');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-118d', 'Faróis LED');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('bmw-serie-1-118d', 'Jantes de liga leve 17"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-1-5-hybrid', 'Toyota Safety Sense');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-1-5-hybrid', 'Cruise control adaptativo');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-1-5-hybrid', 'Câmara de marcha-atrás');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-1-5-hybrid', 'Ecrã tátil de 8"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-1-5-hybrid', 'Apple CarPlay e Android Auto');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-yaris-1-5-hybrid', 'Faróis LED');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('tesla-model-3-standard', 'Autopilot');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('tesla-model-3-standard', 'Ecrã central de 15"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('tesla-model-3-standard', 'Teto panorâmico em vidro');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('tesla-model-3-standard', 'Bancos aquecidos');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('tesla-model-3-standard', 'Câmara 360°');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('tesla-model-3-standard', 'Carregamento rápido');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('mercedes-benz-classe-a-180', 'Sistema MBUX');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('mercedes-benz-classe-a-180', 'Caixa automática 7G-DCT');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('mercedes-benz-classe-a-180', 'Câmara de marcha-atrás');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('mercedes-benz-classe-a-180', 'Ar condicionado automático');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('mercedes-benz-classe-a-180', 'Faróis LED');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('mercedes-benz-classe-a-180', 'Jantes de liga leve 17"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-megane-1-5-dci', 'Ar condicionado automático');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-megane-1-5-dci', 'Sistema de navegação');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-megane-1-5-dci', 'Cruise control');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-megane-1-5-dci', 'Sensores de estacionamento');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-megane-1-5-dci', 'Cartão mãos-livres');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('renault-megane-1-5-dci', 'Jantes de liga leve 16"');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-c-hr-1-8-hybrid', 'Toyota Safety Sense');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-c-hr-1-8-hybrid', 'Cruise control adaptativo');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-c-hr-1-8-hybrid', 'Câmara de marcha-atrás');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-c-hr-1-8-hybrid', 'Ar condicionado bizona');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-c-hr-1-8-hybrid', 'Sensores de estacionamento');
INSERT INTO equipamentos (veiculo_id, descricao) VALUES ('toyota-c-hr-1-8-hybrid', 'Jantes de liga leve 18"');

-- Fotografia do cartão de cada veículo (600×450, usada nas listagens e no comparador)
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('volkswagen-golf-1-6-tdi', 'cartao', 'img/veiculos/volkswagen-golf-1-6-tdi.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('renault-clio-1-0-tce', 'cartao', 'img/veiculos/renault-clio-1-0-tce.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('bmw-serie-1-116d', 'cartao', 'img/veiculos/bmw-serie-1-116d.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('peugeot-208-e-208', 'cartao', 'img/veiculos/peugeot-208-e-208.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-yaris-hybrid', 'cartao', 'img/veiculos/toyota-yaris-hybrid.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('seat-leon-1-5-tsi', 'cartao', 'img/veiculos/seat-leon-1-5-tsi.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('peugeot-208-1-5-bluehdi', 'cartao', 'img/veiculos/peugeot-208-1-5-bluehdi.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('bmw-serie-1-118d', 'cartao', 'img/veiculos/bmw-serie-1-118d.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-yaris-1-5-hybrid', 'cartao', 'img/veiculos/toyota-yaris-1-5-hybrid.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('tesla-model-3-standard', 'cartao', 'img/veiculos/tesla-model-3-standard.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('mercedes-benz-classe-a-180', 'cartao', 'img/veiculos/mercedes-benz-classe-a-180.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('renault-megane-1-5-dci', 'cartao', 'img/veiculos/renault-megane-1-5-dci.webp', 0);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-c-hr-1-8-hybrid', 'cartao', 'img/veiculos/toyota-c-hr-1-8-hybrid.webp', 0);

-- Fotografias da galeria (4 vistas por veículo)
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('volkswagen-golf-1-6-tdi', 'frente', 'img/veiculos/volkswagen-golf-1-6-tdi-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('volkswagen-golf-1-6-tdi', 'lateral', 'img/veiculos/volkswagen-golf-1-6-tdi-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('volkswagen-golf-1-6-tdi', 'traseira', 'img/veiculos/volkswagen-golf-1-6-tdi-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('volkswagen-golf-1-6-tdi', 'interior', 'img/veiculos/volkswagen-golf-1-6-tdi-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('renault-clio-1-0-tce', 'frente', 'img/veiculos/renault-clio-1-0-tce-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('renault-clio-1-0-tce', 'lateral', 'img/veiculos/renault-clio-1-0-tce-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('renault-clio-1-0-tce', 'traseira', 'img/veiculos/renault-clio-1-0-tce-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('renault-clio-1-0-tce', 'interior', 'img/veiculos/renault-clio-1-0-tce-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('bmw-serie-1-116d', 'frente', 'img/veiculos/bmw-serie-1-116d-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('bmw-serie-1-116d', 'lateral', 'img/veiculos/bmw-serie-1-116d-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('bmw-serie-1-116d', 'traseira', 'img/veiculos/bmw-serie-1-116d-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('bmw-serie-1-116d', 'interior', 'img/veiculos/bmw-serie-1-116d-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('peugeot-208-e-208', 'frente', 'img/veiculos/peugeot-208-e-208-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('peugeot-208-e-208', 'lateral', 'img/veiculos/peugeot-208-e-208-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('peugeot-208-e-208', 'traseira', 'img/veiculos/peugeot-208-e-208-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('peugeot-208-e-208', 'interior', 'img/veiculos/peugeot-208-e-208-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-yaris-hybrid', 'frente', 'img/veiculos/toyota-yaris-hybrid-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-yaris-hybrid', 'lateral', 'img/veiculos/toyota-yaris-hybrid-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-yaris-hybrid', 'traseira', 'img/veiculos/toyota-yaris-hybrid-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-yaris-hybrid', 'interior', 'img/veiculos/toyota-yaris-hybrid-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('seat-leon-1-5-tsi', 'frente', 'img/veiculos/seat-leon-1-5-tsi-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('seat-leon-1-5-tsi', 'lateral', 'img/veiculos/seat-leon-1-5-tsi-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('seat-leon-1-5-tsi', 'traseira', 'img/veiculos/seat-leon-1-5-tsi-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('seat-leon-1-5-tsi', 'interior', 'img/veiculos/seat-leon-1-5-tsi-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('peugeot-208-1-5-bluehdi', 'frente', 'img/veiculos/peugeot-208-1-5-bluehdi-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('peugeot-208-1-5-bluehdi', 'lateral', 'img/veiculos/peugeot-208-1-5-bluehdi-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('peugeot-208-1-5-bluehdi', 'traseira', 'img/veiculos/peugeot-208-1-5-bluehdi-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('peugeot-208-1-5-bluehdi', 'interior', 'img/veiculos/peugeot-208-1-5-bluehdi-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('bmw-serie-1-118d', 'frente', 'img/veiculos/bmw-serie-1-118d-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('bmw-serie-1-118d', 'lateral', 'img/veiculos/bmw-serie-1-118d-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('bmw-serie-1-118d', 'traseira', 'img/veiculos/bmw-serie-1-118d-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('bmw-serie-1-118d', 'interior', 'img/veiculos/bmw-serie-1-118d-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-yaris-1-5-hybrid', 'frente', 'img/veiculos/toyota-yaris-1-5-hybrid-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-yaris-1-5-hybrid', 'lateral', 'img/veiculos/toyota-yaris-1-5-hybrid-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-yaris-1-5-hybrid', 'traseira', 'img/veiculos/toyota-yaris-1-5-hybrid-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-yaris-1-5-hybrid', 'interior', 'img/veiculos/toyota-yaris-1-5-hybrid-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('tesla-model-3-standard', 'frente', 'img/veiculos/tesla-model-3-standard-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('tesla-model-3-standard', 'lateral', 'img/veiculos/tesla-model-3-standard-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('tesla-model-3-standard', 'traseira', 'img/veiculos/tesla-model-3-standard-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('tesla-model-3-standard', 'interior', 'img/veiculos/tesla-model-3-standard-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('mercedes-benz-classe-a-180', 'frente', 'img/veiculos/mercedes-benz-classe-a-180-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('mercedes-benz-classe-a-180', 'lateral', 'img/veiculos/mercedes-benz-classe-a-180-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('mercedes-benz-classe-a-180', 'traseira', 'img/veiculos/mercedes-benz-classe-a-180-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('mercedes-benz-classe-a-180', 'interior', 'img/veiculos/mercedes-benz-classe-a-180-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('renault-megane-1-5-dci', 'frente', 'img/veiculos/renault-megane-1-5-dci-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('renault-megane-1-5-dci', 'lateral', 'img/veiculos/renault-megane-1-5-dci-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('renault-megane-1-5-dci', 'traseira', 'img/veiculos/renault-megane-1-5-dci-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('renault-megane-1-5-dci', 'interior', 'img/veiculos/renault-megane-1-5-dci-interior.webp', 4);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-c-hr-1-8-hybrid', 'frente', 'img/veiculos/toyota-c-hr-1-8-hybrid-frente.webp', 1);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-c-hr-1-8-hybrid', 'lateral', 'img/veiculos/toyota-c-hr-1-8-hybrid-lateral.webp', 2);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-c-hr-1-8-hybrid', 'traseira', 'img/veiculos/toyota-c-hr-1-8-hybrid-traseira.webp', 3);
INSERT INTO fotos (veiculo_id, vista, ficheiro, ordem) VALUES ('toyota-c-hr-1-8-hybrid', 'interior', 'img/veiculos/toyota-c-hr-1-8-hybrid-interior.webp', 4);
