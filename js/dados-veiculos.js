// ==========================================================
// GaragemFácil · Dados dos veículos do stand
// Lista com todos os carros. A página de detalhe (veiculo.html)
// lê o "id" do endereço (ex.: veiculo.html?id=renault-clio-1-0-tce)
// e vai buscar aqui os dados desse carro.
// O "id" é igual ao início do nome das fotos em img/veiculos/:
//   <id>.webp           → foto do cartão (600×450)
//   <id>-frente.webp    → fotos da galeria (900×600), também
//   <id>-lateral.webp     -traseira e -interior
// Os cartões do Início e da página Veículos também são criados a partir
// desta lista (js/cartoes.js), por isso basta mudar os dados aqui:
//   reservado: true → mostra a etiqueta "Reservado"
//   destaque: true  → o carro aparece nos destaques da página Início
// ==========================================================

/* Cada objeto é um carro: dados do resumo, da ficha técnica e do equipamento */
const VEICULOS = [
  {
    id: "volkswagen-golf-1-6-tdi",
    destaque: true,
    marca: "Volkswagen", modelo: "Golf", versao: "1.6 TDI Confortline",
    ano: 2018, km: 120000, combustivel: "Gasóleo", caixa: "Manual, 5 velocidades",
    preco: 13900, potencia: "115 cv", cilindrada: "1598 cm³", portas: 5, lugares: 5, cor: "Bege",
    descricao: "Volkswagen Golf económico e muito bem conservado, ideal para quem faz muitos quilómetros. Revisões em dia e garantia de 18 meses.",
    equipamento: ["Ar condicionado automático", "Sensores de estacionamento", "Cruise control", "Apple CarPlay e Android Auto", "Bluetooth", "Jantes de liga leve 16\""]
  },
  {
    id: "renault-clio-1-0-tce",
    destaque: true,
    marca: "Renault", modelo: "Clio", versao: "1.0 TCe Intens",
    ano: 2021, km: 38500, combustivel: "Gasolina", caixa: "Manual, 5 velocidades",
    preco: 15900, potencia: "90 cv", cilindrada: "999 cm³", portas: 5, lugares: 5, cor: "Vermelho",
    descricao: "Renault Clio com poucos quilómetros e um único dono. Prático na cidade, económico e com o equipamento mais pedido.",
    equipamento: ["Ar condicionado automático", "Ecrã tátil de 7\"", "Câmara de marcha-atrás", "Faróis LED", "Cruise control", "Jantes de liga leve 16\""]
  },
  {
    id: "bmw-serie-1-116d",
    destaque: true,
    marca: "BMW", modelo: "Série 1", versao: "116d Line Sport",
    ano: 2018, km: 115000, combustivel: "Gasóleo", caixa: "Manual, 6 velocidades",
    preco: 17900, potencia: "116 cv", cilindrada: "1496 cm³", portas: 5, lugares: 5, cor: "Preto",
    descricao: "BMW Série 1 com tração traseira e consumos baixos. Interior desportivo em bom estado e livro de revisões completo.",
    equipamento: ["Ar condicionado automático", "Sistema de navegação", "Bancos desportivos", "Sensores de estacionamento", "Bluetooth", "Jantes de liga leve 17\""]
  },
  {
    id: "peugeot-208-e-208",
    destaque: true,
    marca: "Peugeot", modelo: "208", versao: "e-208 Allure",
    ano: 2022, km: 21000, combustivel: "Elétrico", caixa: "Automática",
    reservado: true,
    preco: 22900, potencia: "136 cv", cilindrada: "Bateria de 50 kWh", portas: 5, lugares: 5, cor: "Azul",
    descricao: "Peugeot e-208 100% elétrico, com cerca de 340 km de autonomia. Carregamento rápido e quadrante digital 3D.",
    equipamento: ["Quadrante digital 3D", "Carregamento rápido", "Câmara de marcha-atrás", "Ar condicionado automático", "Apple CarPlay e Android Auto", "Faróis LED"]
  },
  {
    id: "toyota-yaris-hybrid",
    destaque: true,
    marca: "Toyota", modelo: "Yaris", versao: "Hybrid Comfort",
    ano: 2020, km: 55000, combustivel: "Híbrido", caixa: "Automática",
    preco: 16400, potencia: "116 cv", cilindrada: "1490 cm³", portas: 5, lugares: 5, cor: "Branco",
    descricao: "Toyota Yaris híbrido com consumos muito baixos na cidade. Fiável, fácil de conduzir e com garantia de 18 meses.",
    equipamento: ["Ar condicionado automático", "Câmara de marcha-atrás", "Cruise control adaptativo", "Ecrã tátil", "Bluetooth", "Faróis LED"]
  },
  {
    id: "seat-leon-1-5-tsi",
    destaque: true,
    marca: "Seat", modelo: "Leon", versao: "1.5 TSI Style",
    ano: 2020, km: 63000, combustivel: "Gasolina", caixa: "Manual, 6 velocidades",
    preco: 16900, potencia: "130 cv", cilindrada: "1498 cm³", portas: 5, lugares: 5, cor: "Azul",
    descricao: "Seat Leon da nova geração, espaçoso e bem equipado. Motor a gasolina suave e económico.",
    equipamento: ["Ar condicionado bizona", "Ecrã tátil de 10\"", "Faróis LED", "Sensores de estacionamento", "Apple CarPlay e Android Auto", "Jantes de liga leve 17\""]
  },
  {
    id: "peugeot-208-1-5-bluehdi",
    marca: "Peugeot", modelo: "208", versao: "1.5 BlueHDi Active",
    ano: 2020, km: 62000, combustivel: "Gasóleo", caixa: "Manual, 6 velocidades",
    preco: 14750, potencia: "100 cv", cilindrada: "1499 cm³", portas: 5, lugares: 5, cor: "Cinzento",
    descricao: "Peugeot 208 a gasóleo com consumos na ordem dos 4 litros. Bom para estrada e cidade, com revisões na marca.",
    equipamento: ["Ar condicionado", "Ecrã tátil", "Cruise control", "Sensores de estacionamento traseiros", "Bluetooth", "Faróis LED"]
  },
  {
    id: "bmw-serie-1-118d",
    marca: "BMW", modelo: "Série 1", versao: "118d Line Sport",
    ano: 2019, km: 89000, combustivel: "Gasóleo", caixa: "Automática, 8 velocidades",
    preco: 21900, potencia: "150 cv", cilindrada: "1995 cm³", portas: 5, lugares: 5, cor: "Branco",
    descricao: "BMW Série 1 com caixa automática de 8 velocidades. Motor potente e económico, com interior desportivo.",
    equipamento: ["Caixa automática Steptronic", "Sistema de navegação", "Bancos desportivos", "Sensores de estacionamento", "Faróis LED", "Jantes de liga leve 17\""]
  },
  {
    id: "toyota-yaris-1-5-hybrid",
    marca: "Toyota", modelo: "Yaris", versao: "1.5 Hybrid Comfort",
    ano: 2022, km: 21000, combustivel: "Híbrido", caixa: "Automática",
    preco: 19500, potencia: "116 cv", cilindrada: "1490 cm³", portas: 5, lugares: 5, cor: "Cinzento prata",
    descricao: "Toyota Yaris da geração mais recente, quase novo. Híbrido com consumos baixos e muitos sistemas de segurança.",
    equipamento: ["Toyota Safety Sense", "Cruise control adaptativo", "Câmara de marcha-atrás", "Ecrã tátil de 8\"", "Apple CarPlay e Android Auto", "Faróis LED"]
  },
  {
    id: "tesla-model-3-standard",
    marca: "Tesla", modelo: "Model 3", versao: "Standard Range Plus",
    ano: 2021, km: 45000, combustivel: "Elétrico", caixa: "Automática",
    preco: 31900, potencia: "283 cv", cilindrada: "Bateria de 55 kWh", portas: 4, lugares: 5, cor: "Branco",
    descricao: "Tesla Model 3 com cerca de 440 km de autonomia e acesso à rede de Superchargers. Atualizações de software pela internet.",
    equipamento: ["Autopilot", "Ecrã central de 15\"", "Teto panorâmico em vidro", "Bancos aquecidos", "Câmara 360°", "Carregamento rápido"]
  },
  {
    id: "mercedes-benz-classe-a-180",
    marca: "Mercedes-Benz", modelo: "Classe A", versao: "180 Style",
    ano: 2020, km: 54000, combustivel: "Gasolina", caixa: "Automática, 7 velocidades",
    preco: 24500, potencia: "136 cv", cilindrada: "1332 cm³", portas: 5, lugares: 5, cor: "Cinzento",
    descricao: "Mercedes Classe A com o sistema MBUX e caixa automática. Confortável, silencioso e muito bem equipado.",
    equipamento: ["Sistema MBUX", "Caixa automática 7G-DCT", "Câmara de marcha-atrás", "Ar condicionado automático", "Faróis LED", "Jantes de liga leve 17\""]
  },
  {
    id: "renault-megane-1-5-dci",
    marca: "Renault", modelo: "Mégane", versao: "1.5 dCi Zen",
    ano: 2017, km: 135000, combustivel: "Gasóleo", caixa: "Manual, 6 velocidades",
    preco: 10900, potencia: "110 cv", cilindrada: "1461 cm³", portas: 5, lugares: 5, cor: "Azul",
    descricao: "Renault Mégane espaçoso e económico, ideal como carro de família. Revisões feitas e pneus novos.",
    equipamento: ["Ar condicionado automático", "Sistema de navegação", "Cruise control", "Sensores de estacionamento", "Cartão mãos-livres", "Jantes de liga leve 16\""]
  },
  {
    id: "toyota-c-hr-1-8-hybrid",
    marca: "Toyota", modelo: "C-HR", versao: "1.8 Hybrid Exclusive",
    ano: 2019, km: 76000, combustivel: "Híbrido", caixa: "Automática",
    preco: 20900, potencia: "122 cv", cilindrada: "1798 cm³", portas: 5, lugares: 5, cor: "Azul",
    descricao: "Toyota C-HR híbrido com um design diferente e posição de condução elevada. Consumos baixos e muito fiável.",
    equipamento: ["Toyota Safety Sense", "Cruise control adaptativo", "Câmara de marcha-atrás", "Ar condicionado bizona", "Sensores de estacionamento", "Jantes de liga leve 18\""]
  }
];

/* Escreve um número com espaço nos milhares (ex.: 120000 → "120 000").
   Usada nos cartões (js/cartoes.js) e na página de detalhe (js/veiculo.js).
   A expressão regular encontra cada posição seguida de grupos de 3 dígitos */
function formatarNumero(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
