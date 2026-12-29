/**
 * Fonte única de dados confirmados da Ratza (Pré-lançamento 2027).
 * Regra estrita: campos vazios ou não confirmados ("" ou null) não devem ser
 * inventados; componentes ocultam automaticamente itens sem dado.
 */
export const RATZA_DATA = {
  launchYear: "2027",
  specs: {
    power: "1000 W",
    powerW: 1000,
    maxSpeed: "32 km/h",
    maxSpeedKmh: 32,
    /** Em confirmação — não exibir na interface enquanto for null */
    widthCm: null as number | null,
    wheelbase: "130 cm",
    wheelbaseCm: 130,
    autonomyRange: "40 a 60 km",
    autonomyMaxKm: 60,
    chargeTime: "6 a 8 horas",
    battery: "Lítio 72V 30Ah, removível",
    charger: "Bivolt (110 a 240 V)",
    maxLoad: "até 150 kg",
    brakes: "A disco, dianteiro e traseiro",
    tires: "120/70-12",
    frame: "Liga de alumínio e ferro",
  },
  commercial: {
    /** Vazio por enquanto — oculto até definição */
    waitlistDiscount: "",
    warranty: "12 meses para motor",
    /** Vazio por enquanto — oculto até definição */
    technicalAssistanceAndParts: "",
    deliveryRegions: "Cotia e região",
    /** Vazio por enquanto — oculto até definição */
    estimatedPrice: "",
  },
  contact: {
    whatsappDigits: "5511925241002",
    whatsappDisplay: "(11) 92524-1002",
    whatsappUrl: "https://wa.me/5511925241002",
    instagramHandle: "@ratzamotos",
    instagramUrl: "https://instagram.com/ratzamotos",
    /** Vazios por enquanto — ocultos no rodapé até definição */
    email: "",
    cnpj: "",
    cityState: "",
  },
} as const;

/**
 * Regra legal para exibir menções a "Sem CNH":
 * Só retorna true se potência <= 1000 W, velocidade <= 32 km/h,
 * largura preenchida <= 70 cm e entre-eixos preenchido <= 130 cm.
 */
export function canDisplaySemCnh(): boolean {
  const { powerW, maxSpeedKmh, widthCm, wheelbaseCm } = RATZA_DATA.specs;
  return (
    powerW !== null &&
    powerW <= 1000 &&
    maxSpeedKmh !== null &&
    maxSpeedKmh <= 32 &&
    widthCm !== null &&
    widthCm <= 70 &&
    wheelbaseCm !== null &&
    wheelbaseCm <= 130
  );
}
