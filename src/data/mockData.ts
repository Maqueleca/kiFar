import { 
  Pharmacy, 
  Medicine, 
  PharmacyMedicine, 
  Reservation, 
  Prescription, 
  Employee, 
  User, 
  AuditLog,
  StockMovement,
  Invoice
} from "@/types";
import { composeInvoice } from "@/lib/invoicing";

export const initialPharmacies: Pharmacy[] = [
  {
    id: "pharm-01",
    name: "Farmalife Luanda — Maianga",
    nif: "5412893041",
    description: "Farmácia de referência em Luanda com atendimento farmacêutico 24 horas e vasto stock de medicamentos e dermocosméticos.",
    phone: "+244 923 441 200",
    email: "maianga@farmalife.co.ao",
    province: "Luanda",
    municipality: "Maianga",
    address: "Avenida Ho Chi Minh, nº 142, Luanda",
    latitude: -8.8368,
    longitude: 13.2343,
    openingHours: "Seg - Dom: 24h",
    isOpenNow: true,
    rating: 4.9,
    totalReviews: 328,
    status: "APPROVED",
    licenseNumber: "MS-ANG-2024-00892",
    licenseDocumentUrl: "/docs/alvara_farmalife_maianga.pdf",
    logoUrl: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=800&auto=format&fit=crop&q=60",
    createdAt: "2025-01-10T08:00:00Z"
  },
  {
    id: "pharm-02",
    name: "Farmácia Central de Talatona",
    nif: "5419082312",
    description: "Localizada no coração de Talatona, com estacionamento privativo, atendimento especializado e serviço de reservas expresso.",
    phone: "+244 931 889 110",
    email: "contacto@centraltalatona.co.ao",
    province: "Luanda",
    municipality: "Talatona",
    address: "Via AL16, Belas Shopping Center, Loja 45, Talatona",
    latitude: -8.9189,
    longitude: 13.1812,
    openingHours: "Seg - Sáb: 07:30 - 22:00 | Dom: 08:00 - 20:00",
    isOpenNow: true,
    rating: 4.8,
    totalReviews: 215,
    status: "APPROVED",
    licenseNumber: "MS-ANG-2023-01420",
    licenseDocumentUrl: "/docs/alvara_central_talatona.pdf",
    logoUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&auto=format&fit=crop&q=60",
    createdAt: "2025-02-14T09:30:00Z"
  },
  {
    id: "pharm-03",
    name: "Farmácia Higiene & Saúde — Kilamba",
    nif: "5420119483",
    description: "A farmácia da família na Centralidade do Kilamba, focada em cuidados infantis, genéricos certificados e acompanhamento glicémico.",
    phone: "+244 945 102 334",
    email: "kilamba@higienesaude.co.ao",
    province: "Luanda",
    municipality: "Kilamba",
    address: "Quarteirão B, Edifício B12, R/C, Cidade do Kilamba",
    latitude: -8.9950,
    longitude: 13.2675,
    openingHours: "Seg - Dom: 07:00 - 23:00",
    isOpenNow: true,
    rating: 4.7,
    totalReviews: 184,
    status: "APPROVED",
    licenseNumber: "MS-ANG-2024-00431",
    licenseDocumentUrl: "/docs/alvara_kilamba.pdf",
    logoUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1583912267670-6575ad473678?w=800&auto=format&fit=crop&q=60",
    createdAt: "2025-03-01T11:00:00Z"
  },
  {
    id: "pharm-04",
    name: "Farmácia Popular da Ingombota",
    nif: "5409182371",
    description: "Tradição e confiança no centro da cidade, com medicamentos essenciais e fórmulas magistrais.",
    phone: "+244 922 778 990",
    email: "popular.ingombota@gmail.com",
    province: "Luanda",
    municipality: "Ingombota",
    address: "Rua Amílcar Cabral, Edifício Cruzeiro, Luanda",
    latitude: -8.8147,
    longitude: 13.2359,
    openingHours: "Seg - Sex: 08:00 - 20:00 | Sáb: 08:00 - 15:00",
    isOpenNow: true,
    rating: 4.6,
    totalReviews: 142,
    status: "APPROVED",
    licenseNumber: "MS-ANG-2022-00109",
    licenseDocumentUrl: "/docs/alvara_ingombota.pdf",
    logoUrl: "https://images.unsplash.com/photo-1563213126-a4273aed2016?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=60",
    createdAt: "2024-11-20T10:00:00Z"
  },
  {
    id: "pharm-05",
    name: "Farmácia Nova Esperança — Viana",
    nif: "5423984712",
    description: "Nova unidade farmacêutica moderna na Estrada de Catete em fase de homologação sanitária.",
    phone: "+244 991 300 456",
    email: "geral@novaesperancaviana.ao",
    province: "Luanda",
    municipality: "Viana",
    address: "Estrada de Catete, Km 14, Junto ao Mercado do 30, Viana",
    latitude: -8.9042,
    longitude: 13.3712,
    openingHours: "Seg - Sáb: 08:00 - 21:00",
    isOpenNow: false,
    rating: 0,
    totalReviews: 0,
    status: "PENDING",
    licenseNumber: "MS-ANG-2026-REG-0012",
    licenseDocumentUrl: "/docs/alvara_viana_submetido.pdf",
    logoUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=800&auto=format&fit=crop&q=60",
    createdAt: "2026-08-10T14:20:00Z"
  },
  {
    id: "pharm-06",
    name: "Farmácia Santa Cecília — Belas",
    nif: "5431092837",
    description: "Unidade em processo de auditoria de conformidade para integração na rede de reservas Ki-Farma.",
    phone: "+244 928 900 123",
    email: "administracao@santaceciliabelas.ao",
    province: "Luanda",
    municipality: "Belas",
    address: "Rua Direita do Morro Bento, Belas",
    latitude: -8.8890,
    longitude: 13.1950,
    openingHours: "Seg - Sáb: 08:00 - 20:00",
    isOpenNow: false,
    rating: 0,
    totalReviews: 0,
    status: "UNDER_REVIEW",
    licenseNumber: "MS-ANG-2026-REV-0087",
    licenseDocumentUrl: "/docs/alvara_belas_auditoria.pdf",
    logoUrl: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&auto=format&fit=crop&q=60",
    createdAt: "2026-08-12T09:15:00Z"
  },
  {
    id: "pharm-07",
    name: "Farmácia Alívio Rápido — Cacuaco",
    nif: "5411098472",
    description: "Conta suspensa temporariamente por auditoria de conformidade de preços e stock.",
    phone: "+244 912 000 998",
    email: "aliviorapido@cacuaco.ao",
    province: "Luanda",
    municipality: "Cacuaco",
    address: "Vila de Cacuaco, Rua Principal",
    latitude: -8.7801,
    longitude: 13.3654,
    openingHours: "Fechado",
    isOpenNow: false,
    rating: 3.2,
    totalReviews: 19,
    status: "SUSPENDED",
    licenseNumber: "MS-ANG-2022-00998",
    licenseDocumentUrl: "/docs/alvara_cacuaco.pdf",
    logoUrl: "https://images.unsplash.com/photo-1563213126-a4273aed2016?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=60",
    createdAt: "2024-05-18T16:00:00Z"
  }
];

export const initialMedicines: Medicine[] = [
  {
    id: "med-01",
    name: "Paracetamol Labesfal 500mg",
    activeIngredient: "Paracetamol",
    dosage: "500 mg",
    pharmaceuticalForm: "Comprimido",
    manufacturer: "Labesfal Farmacêutica",
    category: "Analgésicos e Antipiréticos",
    description: "Medicamento indicado para o alívio de dores ligeiras a moderadas (cefaleias, dores de dentes, dores musculares) e tratamento sintomático da febre.",
    prescriptionRequired: false,
    warnings: "Não exceder a dose máxima recomendada de 4g por dia. Atenção a doentes hepáticos.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-02",
    name: "Amoxicilina + Ácido Clavulânico Sandoz 875/125mg",
    activeIngredient: "Amoxicilina + Ácido Clavulânico",
    dosage: "875 mg + 125 mg",
    pharmaceuticalForm: "Comprimido Revestido",
    manufacturer: "Sandoz / Novartis",
    category: "Antibióticos e Antimicrobianos",
    description: "Antibiótico de largo espectro indicado no tratamento de infeções respiratórias, sinusites, otites, infeções urinárias e cutâneas causadas por bactérias sensíveis.",
    prescriptionRequired: true,
    warnings: "Venda exclusivamente sob receita médica válida. Tomar no início das refeições.",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-03",
    name: "Ibuprofeno Cinfa 600mg",
    activeIngredient: "Ibuprofeno",
    dosage: "600 mg",
    pharmaceuticalForm: "Comprimido Revestido",
    manufacturer: "Cinfa",
    category: "Anti-inflamatórios",
    description: "Anti-inflamatório não esteroide (AINE) indicado no tratamento sintomático da dor e inflamação articular, muscular, dismenorreia e odontalgias.",
    prescriptionRequired: false,
    warnings: "Administrar com alimentos para reduzir risco de irritação gastrointestinal.",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-04",
    name: "Coartem 20/120mg (Arteméter + Lumefantrina)",
    activeIngredient: "Arteméter + Lumefantrina",
    dosage: "20 mg / 120 mg",
    pharmaceuticalForm: "Comprimido",
    manufacturer: "Novartis Pharma",
    category: "Antibióticos e Antimicrobianos",
    description: "Terapia combinada à base de artemisinina (ACT) de primeira linha para o tratamento do paludismo / malária não complicada causada por Plasmodium falciparum.",
    prescriptionRequired: true,
    warnings: "Completar obrigatoriamente o ciclo terapêutico de 3 dias e tomar com refeições gordurosas ou leite.",
    image: "https://images.unsplash.com/photo-1550572017-edb799863814?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-05",
    name: "Omeprazol Mylan 20mg",
    activeIngredient: "Omeprazol",
    dosage: "20 mg",
    pharmaceuticalForm: "Cápsula Gastro-resistente",
    manufacturer: "Mylan / Viatris",
    category: "Gastrointestinal e Digestivo",
    description: "Inibidor da bomba de protões indicado para refluxo gastroesofágico, azia frequente e cicatrização de úlceras gástricas e duodenais.",
    prescriptionRequired: false,
    warnings: "Tomar em jejum 30 minutos antes do pequeno-almoço.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-06",
    name: "Losartan Potássico Teva 50mg",
    activeIngredient: "Losartan Potássico",
    dosage: "50 mg",
    pharmaceuticalForm: "Comprimido Revestido",
    manufacturer: "Teva Pharmaceuticals",
    category: "Saúde Cardiovascular e Hipertensão",
    description: "Antagonista dos recetores da angiotensina II indicado para o tratamento da hipertensão arterial e proteção renal em doentes hipertensos.",
    prescriptionRequired: true,
    warnings: "Uso contínuo sob supervisão médica. Monitorizar pressão arterial regularmente.",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-07",
    name: "Metformina Merck 850mg",
    activeIngredient: "Cloridrato de Metformina",
    dosage: "850 mg",
    pharmaceuticalForm: "Comprimido",
    manufacturer: "Merck",
    category: "Diabetes e Metabolismo",
    description: "Antidiabético oral para o controlo dos níveis de glicose em doentes com diabetes mellitus tipo 2.",
    prescriptionRequired: true,
    warnings: "Tomar com ou imediatamente após as principais refeições.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-08",
    name: "Cetirizina Medinfar 10mg",
    activeIngredient: "Dicloridrato de Cetirizina",
    dosage: "10 mg",
    pharmaceuticalForm: "Comprimido Revestido",
    manufacturer: "Medinfar",
    category: "Antialérgicos e Respiratório",
    description: "Anti-histamínico de 2ª geração indicado para alívio dos sintomas de rinite alérgica sazonal e perene e urticária crónica.",
    prescriptionRequired: false,
    warnings: "Pode causar sonolência ligeira em indivíduos sensíveis.",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-09",
    name: "Cebion Vitamina C 1000mg Efervescente",
    activeIngredient: "Ácido Ascórbico (Vitamina C)",
    dosage: "1000 mg",
    pharmaceuticalForm: "Comprimido Efervescente",
    manufacturer: "Procter & Gamble Health",
    category: "Vitaminas e Suplementos",
    description: "Suplemento de vitamina C pura com sabor a laranja para reforço do sistema imunitário e proteção antioxidante celular.",
    prescriptionRequired: false,
    warnings: "Dissolver em meio copo de água potável.",
    image: "https://images.unsplash.com/photo-1550572017-edb799863814?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-10",
    name: "Cefixima Generis 400mg",
    activeIngredient: "Cefixima",
    dosage: "400 mg",
    pharmaceuticalForm: "Comprimido Revestido",
    manufacturer: "Generis Farmacêutica",
    category: "Antibióticos e Antimicrobianos",
    description: "Cefalosporina oral de terceira geração para tratamento de infeções do trato respiratório e urinário resistente.",
    prescriptionRequired: true,
    warnings: "Prescrição médica obrigatória. Não suspender o tratamento antes do prazo.",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-11",
    name: "Xarope Benylin 4 Flu Tosse e Gripe 100ml",
    activeIngredient: "Paracetamol + Pseudoefedrina + Dextrometorfano",
    dosage: "100 ml",
    pharmaceuticalForm: "Xarope",
    manufacturer: "Johnson & Johnson",
    category: "Antialérgicos e Respiratório",
    description: "Xarope multi-sintomático eficaz no combate à febre, tosse seca, congestão nasal e dores no corpo causadas por gripes e constipações.",
    prescriptionRequired: false,
    warnings: "Não recomendado para crianças menores de 6 anos sem parecer pediátrico.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "med-12",
    name: "Bactroban Pomada 20mg/g 15g",
    activeIngredient: "Mupirocina",
    dosage: "20 mg / g",
    pharmaceuticalForm: "Pomada Tópica",
    manufacturer: "GSK - GlaxoSmithKline",
    category: "Dermatologia e Cuidados",
    description: "Pomada antibiótica tópica para o tratamento de infeções cutâneas primárias e secundárias como impétigo, foliculite e feridas infetadas.",
    prescriptionRequired: true,
    warnings: "Uso exclusivamente cutâneo. Evitar contacto com os olhos.",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&auto=format&fit=crop&q=60"
  }
];

export const initialPharmacyMedicines: PharmacyMedicine[] = [
  // Farmalife Luanda - Maianga (pharm-01)
  {
    id: "pm-01",
    pharmacyId: "pharm-01",
    medicineId: "med-01",
    price: 1800, // 1.800 Kz
    stock: 84,
    minimumStock: 20,
    batchNumber: "LT-2025-098",
    expirationDate: "2027-11-30",
    status: "AVAILABLE"
  },
  {
    id: "pm-02",
    pharmacyId: "pharm-01",
    medicineId: "med-02",
    price: 8500, // 8.500 Kz
    stock: 28,
    minimumStock: 15,
    batchNumber: "SAN-8812",
    expirationDate: "2026-10-15",
    status: "AVAILABLE"
  },
  {
    id: "pm-03",
    pharmacyId: "pharm-01",
    medicineId: "med-03",
    price: 3200,
    stock: 45,
    minimumStock: 15,
    batchNumber: "CNF-7740",
    expirationDate: "2027-04-20",
    status: "AVAILABLE"
  },
  {
    id: "pm-04",
    pharmacyId: "pharm-01",
    medicineId: "med-04",
    price: 14500, // Coartem 14.500 Kz
    stock: 6, // Stock Baixo! Alerta
    minimumStock: 12,
    batchNumber: "NOV-9011",
    expirationDate: "2026-12-31",
    status: "AVAILABLE"
  },
  {
    id: "pm-05",
    pharmacyId: "pharm-01",
    medicineId: "med-05",
    price: 4200,
    stock: 35,
    minimumStock: 10,
    batchNumber: "MYL-3312",
    expirationDate: "2027-08-15",
    status: "AVAILABLE"
  },
  {
    id: "pm-06",
    pharmacyId: "pharm-01",
    medicineId: "med-06",
    price: 6100,
    stock: 19,
    minimumStock: 10,
    batchNumber: "TEV-4490",
    expirationDate: "2026-09-01",
    status: "AVAILABLE"
  },
  {
    id: "pm-07",
    pharmacyId: "pharm-01",
    medicineId: "med-07",
    price: 5400,
    stock: 0, // Esgotado
    minimumStock: 10,
    batchNumber: "MRK-1099",
    expirationDate: "2027-01-20",
    status: "OUT_OF_STOCK"
  },
  {
    id: "pm-08",
    pharmacyId: "pharm-01",
    medicineId: "med-08",
    price: 2900,
    stock: 4, // Stock Baixo!
    minimumStock: 10,
    batchNumber: "MED-5501",
    expirationDate: "2027-05-18",
    status: "AVAILABLE"
  },
  {
    id: "pm-09",
    pharmacyId: "pharm-01",
    medicineId: "med-09",
    price: 4800,
    stock: 52,
    minimumStock: 15,
    batchNumber: "CEB-2025A",
    expirationDate: "2027-07-30",
    status: "AVAILABLE"
  },
  {
    id: "pm-10",
    pharmacyId: "pharm-01",
    medicineId: "med-10",
    price: 11200,
    stock: 14,
    minimumStock: 8,
    batchNumber: "GEN-9943",
    expirationDate: "2026-11-10",
    status: "AVAILABLE"
  },
  {
    id: "pm-11",
    pharmacyId: "pharm-01",
    medicineId: "med-11",
    price: 5900,
    stock: 22,
    minimumStock: 10,
    batchNumber: "JJ-6041",
    expirationDate: "2027-03-25",
    status: "AVAILABLE"
  },
  {
    id: "pm-12",
    pharmacyId: "pharm-01",
    medicineId: "med-12",
    price: 7800,
    stock: 18,
    minimumStock: 8,
    batchNumber: "GSK-1192",
    expirationDate: "2027-09-30",
    status: "AVAILABLE"
  },

  // Farmácia Central de Talatona (pharm-02)
  {
    id: "pm-13",
    pharmacyId: "pharm-02",
    medicineId: "med-01",
    price: 1950,
    stock: 65,
    minimumStock: 20,
    batchNumber: "LT-2025-110",
    expirationDate: "2027-12-31",
    status: "AVAILABLE"
  },
  {
    id: "pm-14",
    pharmacyId: "pharm-02",
    medicineId: "med-02",
    price: 8900,
    stock: 19,
    minimumStock: 10,
    batchNumber: "SAN-8819",
    expirationDate: "2026-08-30",
    status: "AVAILABLE"
  },
  {
    id: "pm-15",
    pharmacyId: "pharm-02",
    medicineId: "med-04",
    price: 13900,
    stock: 25,
    minimumStock: 10,
    batchNumber: "NOV-9044",
    expirationDate: "2027-02-18",
    status: "AVAILABLE"
  },
  {
    id: "pm-16",
    pharmacyId: "pharm-02",
    medicineId: "med-09",
    price: 4600,
    stock: 40,
    minimumStock: 12,
    batchNumber: "CEB-2025B",
    expirationDate: "2027-06-15",
    status: "AVAILABLE"
  }
];

export const initialReservations: Reservation[] = [
  {
    id: "res-01",
    code: "KF-2026-000145",
    userId: "usr-05",
    customerName: "Manuel Domingos da Silva",
    customerPhone: "+244 923 881 405",
    customerEmail: "manuel.silva@netangola.ao",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    status: "PENDING",
    items: [
      {
        id: "item-01",
        medicineId: "med-04",
        medicineName: "Coartem 20/120mg (Arteméter + Lumefantrina)",
        dosage: "20 mg / 120 mg",
        quantity: 1,
        unitPrice: 14500,
        totalPrice: 14500
      },
      {
        id: "item-02",
        medicineId: "med-01",
        medicineName: "Paracetamol Labesfal 500mg",
        dosage: "500 mg",
        quantity: 2,
        unitPrice: 1800,
        totalPrice: 3600
      }
    ],
    totalAmount: 18100,
    notes: "Preciso de levantar até às 18h de hoje por favor.",
    qrCode: "KF-2026-000145-SEC-99812",
    createdAt: "2026-08-18T10:15:00Z",
    updatedAt: "2026-08-18T10:15:00Z"
  },
  {
    id: "res-02",
    code: "KF-2026-000144",
    userId: "usr-06",
    customerName: "Esperança Ndalu Kwanza",
    customerPhone: "+244 945 220 918",
    customerEmail: "esperanca.kwanza@gmail.com",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    status: "PROCESSING",
    items: [
      {
        id: "item-03",
        medicineId: "med-02",
        medicineName: "Amoxicilina + Ácido Clavulânico Sandoz 875/125mg",
        dosage: "875 mg + 125 mg",
        quantity: 1,
        unitPrice: 8500,
        totalPrice: 8500
      },
      {
        id: "item-04",
        medicineId: "med-09",
        medicineName: "Cebion Vitamina C 1000mg Efervescente",
        dosage: "1000 mg",
        quantity: 1,
        unitPrice: 4800,
        totalPrice: 4800
      }
    ],
    totalAmount: 13300,
    notes: "Receita médica já validada no balcão.",
    qrCode: "KF-2026-000144-SEC-41208",
    createdAt: "2026-08-18T09:40:00Z",
    updatedAt: "2026-08-18T10:00:00Z"
  },
  {
    id: "res-03",
    code: "KF-2026-000143",
    userId: "usr-07",
    customerName: "António Sebastião de Castro",
    customerPhone: "+244 912 345 678",
    customerEmail: "antonio.castro@angolamail.ao",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    status: "READY",
    items: [
      {
        id: "item-05",
        medicineId: "med-06",
        medicineName: "Losartan Potássico Teva 50mg",
        dosage: "50 mg",
        quantity: 2,
        unitPrice: 6100,
        totalPrice: 12200
      }
    ],
    totalAmount: 12200,
    notes: "Embalagem separada na gaveta de reservas prioritárias.",
    qrCode: "KF-2026-000143-SEC-77610",
    createdAt: "2026-08-18T08:20:00Z",
    updatedAt: "2026-08-18T09:10:00Z"
  },
  {
    id: "res-04",
    code: "KF-2026-000142",
    userId: "usr-08",
    customerName: "Ana Paula Afonso",
    customerPhone: "+244 931 990 412",
    customerEmail: "anapaula.afonso@hotmail.com",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    status: "COMPLETED",
    items: [
      {
        id: "item-06",
        medicineId: "med-11",
        medicineName: "Xarope Benylin 4 Flu Tosse e Gripe 100ml",
        dosage: "100 ml",
        quantity: 1,
        unitPrice: 5900,
        totalPrice: 5900
      },
      {
        id: "item-07",
        medicineId: "med-03",
        medicineName: "Ibuprofeno Cinfa 600mg",
        dosage: "600 mg",
        quantity: 1,
        unitPrice: 3200,
        totalPrice: 3200
      }
    ],
    totalAmount: 9100,
    notes: "Levantamento efetuado às 09h00 com pagamento TPA.",
    qrCode: "KF-2026-000142-SEC-12093",
    createdAt: "2026-08-17T16:30:00Z",
    updatedAt: "2026-08-18T09:02:00Z"
  },
  {
    id: "res-05",
    code: "KF-2026-000141",
    userId: "usr-09",
    customerName: "Kiame Mateus Bernardo",
    customerPhone: "+244 924 551 098",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    status: "CANCELLED",
    items: [
      {
        id: "item-08",
        medicineId: "med-10",
        medicineName: "Cefixima Generis 400mg",
        dosage: "400 mg",
        quantity: 1,
        unitPrice: 11200,
        totalPrice: 11200
      }
    ],
    totalAmount: 11200,
    notes: "Cancelado pelo cliente por mudança de prescrição médica.",
    qrCode: "KF-2026-000141-SEC-55109",
    createdAt: "2026-08-17T11:00:00Z",
    updatedAt: "2026-08-17T14:10:00Z"
  }
];

export const initialPrescriptions: Prescription[] = [
  {
    id: "rx-01",
    code: "RX-2026-0098",
    userId: "usr-05",
    customerName: "Manuel Domingos da Silva",
    customerPhone: "+244 923 881 405",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    fileUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=60",
    fileName: "receita_clinica_girassol_dr_antonio.jpg",
    patientNotes: "Receita passada hoje de manhã na Clínica Girassol pelo Dr. António. Por favor verificar se têm os medicamentos em stock.",
    status: "RECEIVED",
    createdAt: "2026-08-18T10:40:00Z",
    updatedAt: "2026-08-18T10:40:00Z"
  },
  {
    id: "rx-02",
    code: "RX-2026-0097",
    userId: "usr-06",
    customerName: "Esperança Ndalu Kwanza",
    customerPhone: "+244 945 220 918",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    fileUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=60",
    fileName: "receita_pediatria_dra_margarida.png",
    patientNotes: "Amoxicilina para a minha filha de 7 anos. Já enviei a dosagem indicada.",
    status: "APPROVED",
    pharmacistNotes: "Receita válida emitida pela Ordem dos Médicos. Amoxicilina + Ácido Clavulânico 875mg disponível no stock.",
    reviewedBy: "Dr. Carlos Kiala (Farmacêutico)",
    approvedMedicines: [
      {
        medicineId: "med-02",
        name: "Amoxicilina + Ácido Clavulânico Sandoz",
        dosage: "875/125mg",
        quantity: 1,
        price: 8500
      }
    ],
    createdAt: "2026-08-18T09:10:00Z",
    updatedAt: "2026-08-18T09:35:00Z"
  },
  {
    id: "rx-03",
    code: "RX-2026-0096",
    userId: "usr-10",
    customerName: "João Baptista Vunge",
    customerPhone: "+244 933 112 456",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    fileUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=60",
    fileName: "receita_antiga_ilegivel.jpg",
    patientNotes: "Preciso de comprar este calmante urgente.",
    status: "REJECTED",
    pharmacistNotes: "Receita ilegível e com data de validade expirada (emitida há mais de 6 meses). Necessita de nova prescrição médica atualizada.",
    reviewedBy: "Dra. Teresa Van-Dúnem",
    createdAt: "2026-08-17T15:20:00Z",
    updatedAt: "2026-08-17T16:00:00Z"
  }
];

export const initialEmployees: Employee[] = [
  {
    id: "emp-01",
    pharmacyId: "pharm-01",
    name: "Dr. Carlos Kiala",
    email: "carlos.kiala@farmalife.co.ao",
    phone: "+244 923 111 222",
    role: "PHARMACIST",
    roleTitle: "Farmacêutico Responsável Técnico",
    permissions: ["VALIDATE_PRESCRIPTIONS", "MANAGE_MEDICINES", "VIEW_STOCK", "PROCESS_RESERVATIONS"],
    status: "ACTIVE",
    createdAt: "2025-01-15T09:00:00Z"
  },
  {
    id: "emp-02",
    pharmacyId: "pharm-01",
    name: "Sandra Neto Gonçalves",
    email: "sandra.neto@farmalife.co.ao",
    phone: "+244 935 889 001",
    role: "ATTENDANT",
    roleTitle: "Atendente de Balcão Sénior",
    permissions: ["PROCESS_RESERVATIONS", "VIEW_STOCK", "DELIVER_MEDICINES"],
    status: "ACTIVE",
    createdAt: "2025-02-01T10:30:00Z"
  },
  {
    id: "emp-03",
    pharmacyId: "pharm-01",
    name: "Eng. Mário dos Santos",
    email: "mario.santos@farmalife.co.ao",
    phone: "+244 912 770 334",
    role: "GESTIONARIO",
    roleTitle: "Gestor de Inventário e Compras",
    permissions: ["MANAGE_STOCK", "MANAGE_PRICES", "VIEW_REPORTS", "MANAGE_SUPPLIERS"],
    status: "ACTIVE",
    createdAt: "2025-01-20T11:00:00Z"
  },
  {
    id: "emp-04",
    pharmacyId: "pharm-01",
    name: "Dra. Teresa Van-Dúnem",
    email: "teresa.vandunem@farmalife.co.ao",
    phone: "+244 924 990 128",
    role: "PHARMACY_ADMIN",
    roleTitle: "Diretora Geral da Farmácia",
    permissions: ["ALL_PHARMACY_PERMISSIONS"],
    status: "ACTIVE",
    createdAt: "2025-01-10T08:00:00Z"
  }
];

export const initialStockMovements: StockMovement[] = [
  {
    id: "mov-01",
    pharmacyId: "pharm-01",
    medicineId: "med-01",
    medicineName: "Paracetamol Labesfal 500mg",
    type: "ENTRY",
    quantity: 100,
    previousStock: 4,
    newStock: 104,
    reason: "Receção de encomenda do distribuidor AngoFarma (Guia nº 9841)",
    performedBy: "Eng. Mário dos Santos",
    createdAt: "2026-08-15T09:30:00Z"
  },
  {
    id: "mov-02",
    pharmacyId: "pharm-01",
    medicineId: "med-01",
    medicineName: "Paracetamol Labesfal 500mg",
    type: "EXIT",
    quantity: 20,
    previousStock: 104,
    newStock: 84,
    reason: "Vendas e levantamentos de reservas ao balcão",
    performedBy: "Sandra Neto Gonçalves",
    createdAt: "2026-08-17T18:00:00Z"
  },
  {
    id: "mov-03",
    pharmacyId: "pharm-01",
    medicineId: "med-04",
    medicineName: "Coartem 20/120mg (Arteméter + Lumefantrina)",
    type: "ADJUSTMENT",
    quantity: -2,
    previousStock: 8,
    newStock: 6,
    reason: "Caixas danificadas durante inspeção de humidade",
    performedBy: "Dr. Carlos Kiala",
    createdAt: "2026-08-18T08:00:00Z"
  }
];

export const initialUsers: User[] = [
  {
    id: "usr-01",
    name: "Administrador Global Ki-Farma",
    email: "admin@kifarma.ao",
    phone: "+244 923 000 001",
    role: "SUPER_ADMIN",
    status: "ACTIVE",
    createdAt: "2024-10-01T08:00:00Z"
  },
  {
    id: "usr-02",
    name: "Dra. Teresa Van-Dúnem (Diretora Farmalife)",
    email: "teresa.vandunem@farmalife.co.ao",
    phone: "+244 924 990 128",
    role: "PHARMACY_ADMIN",
    pharmacyId: "pharm-01",
    status: "ACTIVE",
    createdAt: "2025-01-10T08:00:00Z"
  },
  {
    id: "usr-03",
    name: "Dr. Carlos Kiala (Farmacêutico)",
    email: "carlos.kiala@farmalife.co.ao",
    phone: "+244 923 111 222",
    role: "PHARMACIST",
    pharmacyId: "pharm-01",
    status: "ACTIVE",
    createdAt: "2025-01-15T09:00:00Z"
  },
  {
    id: "usr-04",
    name: "Sandra Neto (Atendente)",
    email: "sandra.neto@farmalife.co.ao",
    phone: "+244 935 889 001",
    role: "ATTENDANT",
    pharmacyId: "pharm-01",
    status: "ACTIVE",
    createdAt: "2025-02-01T10:30:00Z"
  },
  {
    id: "usr-05",
    name: "Manuel Domingos da Silva",
    email: "manuel.silva@netangola.ao",
    phone: "+244 923 881 405",
    role: "CLIENT",
    status: "ACTIVE",
    createdAt: "2025-05-12T14:00:00Z"
  },
  {
    id: "usr-06",
    name: "Esperança Ndalu Kwanza",
    email: "esperanca.kwanza@gmail.com",
    phone: "+244 945 220 918",
    role: "CLIENT",
    status: "ACTIVE",
    createdAt: "2025-06-20T11:20:00Z"
  },
  {
    id: "usr-07",
    name: "António Sebastião de Castro",
    email: "antonio.castro@angolamail.ao",
    phone: "+244 912 345 678",
    role: "CLIENT",
    status: "ACTIVE",
    createdAt: "2025-07-02T16:45:00Z"
  },
  {
    id: "usr-08",
    name: "Ana Paula Afonso",
    email: "anapaula.afonso@hotmail.com",
    phone: "+244 931 990 412",
    role: "CLIENT",
    status: "ACTIVE",
    createdAt: "2025-08-01T09:15:00Z"
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: "log-01",
    userId: "usr-01",
    userName: "Administrador Global Ki-Farma",
    action: "PHARMACY_APPROVED",
    entity: "Pharmacy",
    entityId: "pharm-01",
    details: "Farmácia 'Farmalife Luanda — Maianga' aprovada e ativada na plataforma após verificação da licença sanitária.",
    createdAt: "2025-01-10T08:30:00Z"
  },
  {
    id: "log-02",
    userId: "usr-02",
    userName: "Dra. Teresa Van-Dúnem",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    action: "MEDICINE_PRICE_UPDATED",
    entity: "PharmacyMedicine",
    entityId: "pm-01",
    details: "Preço do medicamento 'Paracetamol Labesfal 500mg' atualizado para 1.800 Kz.",
    createdAt: "2026-08-16T11:15:00Z"
  },
  {
    id: "log-03",
    userId: "usr-03",
    userName: "Dr. Carlos Kiala",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    action: "PRESCRIPTION_APPROVED",
    entity: "Prescription",
    entityId: "rx-02",
    details: "Receita RX-2026-0097 aprovada e disponibilizada para reserva.",
    createdAt: "2026-08-18T09:35:00Z"
  },
  {
    id: "log-04",
    userId: "usr-04",
    userName: "Sandra Neto Gonçalves",
    pharmacyId: "pharm-01",
    pharmacyName: "Farmalife Luanda — Maianga",
    action: "RESERVATION_COMPLETED",
    entity: "Reservation",
    entityId: "res-04",
    details: "Reserva KF-2026-000142 levantada e concluída com sucesso no balcão.",
    createdAt: "2026-08-18T09:02:00Z"
  }
];

const farmalife = initialPharmacies[0];
const talatona = initialPharmacies[1];
const seededInvoices: Invoice[] = [];

const seedInvoice = (
  pharmacy: Pharmacy,
  issuedBy: string,
  input: Parameters<typeof composeInvoice>[0]["input"],
) => {
  const invoice = composeInvoice({ existing: seededInvoices, pharmacy, issuedBy, input });
  seededInvoices.push(invoice);
  return invoice;
};

seedInvoice(farmalife, "Sandra Neto Gonçalves", {
  type: "FATURA",
  source: "RESERVATION",
  status: "PAID",
  customerName: "Ana Paula Afonso",
  customerNif: "500928371",
  customerPhone: "+244 931 990 412",
  customerEmail: "anapaula.afonso@hotmail.com",
  items: [
    { medicineId: "med-11", description: "Xarope Benylin 4 Flu Tosse e Gripe 100ml", quantity: 1, unitPrice: 5900, vatRate: 0 },
    { medicineId: "med-03", description: "Ibuprofeno Cinfa 600mg", quantity: 1, unitPrice: 3200, vatRate: 0 },
  ],
  paymentMethod: "Multicaixa",
  notes: "Levantamento da reserva KF-2026-000142.",
  reservationId: "res-04",
  amountPaid: 9100,
  issuedAt: "2026-08-18T09:02:00Z",
  paidAt: "2026-08-18T09:02:00Z",
  createdAt: "2026-08-18T09:02:00Z",
});

const posInvoice = seedInvoice(farmalife, "Sandra Neto Gonçalves", {
  type: "FATURA",
  source: "POS",
  status: "PAID",
  customerName: "Consumidor final",
  items: [
    { medicineId: "med-01", description: "Paracetamol Labesfal 500mg", quantity: 2, unitPrice: 1800, vatRate: 0 },
    { medicineId: "med-09", description: "Cebion Vitamina C 1000mg Efervescente", quantity: 1, unitPrice: 8500, vatRate: 14 },
  ],
  paymentMethod: "Dinheiro",
  notes: "Venda de balcão — caixa 1.",
  amountPaid: 12100,
  issuedAt: "2026-08-20T11:18:00Z",
  paidAt: "2026-08-20T11:18:00Z",
  createdAt: "2026-08-20T11:18:00Z",
});

seedInvoice(farmalife, "Dra. Teresa Van-Dúnem", {
  type: "FATURA",
  source: "MANUAL",
  status: "OVERDUE",
  customerName: "Clínica Sagrada Esperança",
  customerNif: "5410029981",
  customerPhone: "+244 222 400 100",
  customerEmail: "compras@sagradaesperanca.ao",
  items: [
    { medicineId: "med-06", description: "Losartan Potássico Teva 50mg", quantity: 10, unitPrice: 6100, vatRate: 0 },
    { medicineId: "med-05", description: "Omeprazol Generis 20mg", quantity: 8, unitPrice: 4200, vatRate: 0 },
  ],
  paymentMethod: "Crédito",
  dueDate: "2026-08-10T00:00:00Z",
  notes: "Fornecimento a crédito — 30 dias.",
  amountPaid: 0,
  issuedAt: "2026-07-11T15:40:00Z",
  createdAt: "2026-07-11T15:40:00Z",
});

const partialInvoice = seedInvoice(farmalife, "Dra. Teresa Van-Dúnem", {
  type: "FATURA",
  source: "MANUAL",
  status: "PARTIAL",
  customerName: "Empresa Pública de Transportes de Luanda",
  customerNif: "5001122334",
  customerPhone: "+244 923 110 220",
  items: [
    { medicineId: "med-02", description: "Amoxicilina Cinfa 500mg", quantity: 12, unitPrice: 3500, vatRate: 0 },
  ],
  paymentMethod: "Transferência",
  dueDate: "2026-09-05T00:00:00Z",
  notes: "Adiantamento de 50% recebido por transferência.",
  amountPaid: 21000,
  issuedAt: "2026-08-12T10:00:00Z",
  createdAt: "2026-08-12T10:00:00Z",
});

seedInvoice(farmalife, "Sandra Neto Gonçalves", {
  type: "PROFORMA",
  source: "MANUAL",
  status: "DRAFT",
  customerName: "Hotel Intercontinental Luanda",
  customerNif: "5417788123",
  customerPhone: "+244 222 391 000",
  items: [
    { medicineId: "med-08", description: "Cetirizina Medinfar 10mg", quantity: 24, unitPrice: 2100, vatRate: 14 },
  ],
  paymentMethod: "Crédito",
  notes: "Orçamento para enfermagem do hotel. Válido 15 dias.",
  createdAt: "2026-08-19T16:05:00Z",
});

seedInvoice(farmalife, "Sandra Neto Gonçalves", {
  type: "FATURA",
  source: "MANUAL",
  status: "DRAFT",
  customerName: "João Manuel da Silva",
  customerPhone: "+244 922 441 009",
  items: [
    { medicineId: "med-04", description: "Captopril Labesfal 25mg", quantity: 1, unitPrice: 2400, vatRate: 0 },
  ],
  paymentMethod: "Multicaixa",
  notes: "Rascunho a aguardar NIF do cliente.",
  createdAt: "2026-08-21T08:40:00Z",
});

seedInvoice(farmalife, "Dra. Teresa Van-Dúnem", {
  type: "NOTA_CREDITO",
  source: "MANUAL",
  status: "ISSUED",
  customerName: posInvoice.customerName,
  items: [
    { medicineId: "med-01", description: "Devolução Paracetamol Labesfal 500mg", quantity: 1, unitPrice: 1800, vatRate: 0 },
  ],
  paymentMethod: "Dinheiro",
  notes: "Devolução de 1 unidade — embalagem aberta recusada.",
  relatedInvoiceId: posInvoice.id,
  relatedInvoiceCode: posInvoice.code,
  amountPaid: 0,
  issuedAt: "2026-08-20T14:22:00Z",
  createdAt: "2026-08-20T14:22:00Z",
});

seedInvoice(farmalife, "Sandra Neto Gonçalves", {
  type: "RECIBO",
  source: "MANUAL",
  status: "PAID",
  customerName: partialInvoice.customerName,
  customerNif: partialInvoice.customerNif,
  items: [
    { description: "Recebimento parcial da fatura de antibióticos", quantity: 1, unitPrice: 21000, vatRate: 0 },
  ],
  paymentMethod: "Transferência",
  notes: "Recibo do adiantamento de 21.000 Kz.",
  relatedInvoiceId: partialInvoice.id,
  relatedInvoiceCode: partialInvoice.code,
  amountPaid: 21000,
  issuedAt: "2026-08-12T10:12:00Z",
  paidAt: "2026-08-12T10:12:00Z",
  createdAt: "2026-08-12T10:12:00Z",
});

seedInvoice(talatona, "Farmácia Central de Talatona", {
  type: "FATURA",
  source: "POS",
  status: "PAID",
  customerName: "Consumidor final",
  items: [
    { medicineId: "med-07", description: "Loratadina Ratiopharm 10mg", quantity: 1, unitPrice: 2800, vatRate: 0 },
  ],
  paymentMethod: "Express",
  amountPaid: 2800,
  issuedAt: "2026-08-19T18:30:00Z",
  paidAt: "2026-08-19T18:30:00Z",
  createdAt: "2026-08-19T18:30:00Z",
});

export const initialInvoices: Invoice[] = seededInvoices;

