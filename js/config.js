// Configurações Globais da Auto Prime Funilaria & Pintura
const CONFIG = {
  companyName: "Auto Prime Funilaria & Pintura",
  instagramHandle: "autoprimefunilaria",
  instagramUrl: "https://www.instagram.com/autoprimefunilaria",
  
  // Contatos Oficiais
  phoneLandline: "(11) 2092-7925",
  whatsappNumber: "5511976812002", // Formato internacional sem caracteres especiais
  whatsappDisplay: "(11) 97681-2002",
  
  // Endereço e Atendimento
  cityState: "São Paulo - SP",
  address: "Avenida Conselheiro Carrão, 1047 – Vila Carrão, São Paulo - SP",
  cep: "03403-000",
  businessHours: "Segunda a Sexta: 08:00 às 18:00 | Sábado: 08:00 às 12:00",
  
  // Serviços para o Simulador de Orçamento
  services: [
    { id: "funilaria", name: "Funilaria & Lanternagem Express", icon: "hammer" },
    { id: "pintura", name: "Pintura Automotiva em Estufa", icon: "paint-brush" },
    { id: "martelinho", name: "Martelinho de Ouro (PDR)", icon: "tools" },
    { id: "polimento", name: "Polimento Técnico & Cristalização", icon: "sparkles" },
    { id: "rodas", name: "Restauração & Pintura de Rodas", icon: "circle-notch" },
    { id: "seguro", name: "Reparo por Seguradora", icon: "shield-alt" }
  ],
  
  // Tamanhos de Veículo
  vehicleSizes: [
    { id: "hatch", name: "Hatch / Compacto (ex: HB20, Onix, Polo)" },
    { id: "sedan", name: "Sedan / Médio (ex: Civic, Corolla, Cruze)" },
    { id: "suv", name: "SUV / Pick-up / Grande (ex: Compass, Hilux, BMW X3)" },
    { id: "luxo", name: "Esportivo / Luxo (ex: Porsche, BMW M, Mercedes)" }
  ],
  
  // Gravidade do Dano
  damageLevels: [
    { id: "leve", name: "Leve (Riscos superficiais, pequenos amassados sem pintura)" },
    { id: "medio", name: "Médio (Danificou pintura de 1 a 2 peças ou parachoque)" },
    { id: "grave", name: "Grave (Colisão de médio/grande porte / Várias peças)" }
  ]
};
