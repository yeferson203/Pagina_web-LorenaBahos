export type Service = {
  name: string;
  eyebrow: string;
  desc: string;
  /** Si existe, el servicio tiene su propia página en /servicios/<slug>. */
  slug?: string;
};

export const SERVICES: Service[] = [
  {
    name: "Limpieza facial profunda e hidratación",
    eyebrow: "Cuidado facial especializado",
    desc: "Un tratamiento diseñado para eliminar impurezas, favorecer la renovación de la piel y proporcionar una hidratación profunda, dejando el rostro fresco, suave y luminoso.",
    slug: "limpieza-facial-hidratacion-profunda-mocoa",
  },
  {
    name: "Tratamiento especializado para el melasma",
    eyebrow: "Cuidado avanzado para pieles con manchas",
    desc: "Un abordaje personalizado para el cuidado de la piel con hiperpigmentación, orientado a mejorar la apariencia de las manchas y favorecer un tono cutáneo más uniforme y luminoso.",
    slug: "tratamiento-melasma-manchas-mocoa",
  },
  {
    name: "Rejuvenecimiento facial con Jato de Plasma",
    eyebrow: "Innovación brasileña al servicio de tu belleza",
    desc: "Tecnología de origen brasileño que incorpora innovación y precisión en los tratamientos estéticos. Un procedimiento especializado orientado al cuidado de la piel y la mejoría de su apariencia, mediante un protocolo personalizado según las necesidades de cada paciente.",
    slug: "rejuvenecimiento-facial-jato-de-plasma-mocoa",
  },
  {
    name: "Rejuvenecimiento y tensado de párpados",
    eyebrow: "Tecnología avanzada para una mirada rejuvenecida",
    desc: "Tecnología brasileña aplicada al cuidado del contorno ocular mediante un procedimiento no quirúrgico, orientado a favorecer la retracción cutánea y mejorar la apariencia de la piel de los párpados, estimulando los procesos naturales de reparación y regeneración cutánea.",
    slug: "rejuvenecimiento-parpados-sin-cirugia-mocoa",
  },
  {
    name: "Eliminación de lesiones cutáneas",
    eyebrow:
      "Tecnología brasileña y cuidado especializado para una piel de apariencia más uniforme, limpia y saludable",
    desc: "Un procedimiento especializado con tecnología brasileña, orientado al tratamiento de determinadas lesiones cutáneas benignas, como verrugas y acrocordones, para favorecer una apariencia más uniforme y cuidada de la piel.",
    slug: "eliminacion-verrugas-lesiones-piel-mocoa",
  },
  {
    name: "Eliminación de tatuajes y micropigmentación",
    eyebrow: "Tecnología láser para una nueva versión de tu piel",
    desc: "Recupera la naturalidad de tu piel con tecnología láser Omer Smart de nanosegundos. Un procedimiento especializado diseñado para tratar pigmentos de tatuajes y micropigmentaciones de cejas, mediante parámetros personalizados según el tipo, color y profundidad del pigmento.",
    slug: "eliminacion-tatuajes-micropigmentacion-laser-mocoa",
  },
  {
    name: "Hidratación y pigmentación semipermanente de labios",
    eyebrow: "El arte de unos labios naturalmente bellos",
    desc: "Un tratamiento especializado que combina cuidado, revitalización y pigmentación semipermanente para realzar el tono natural de tus labios, aportar una apariencia fresca y armoniosa y destacar su belleza con un acabado delicado y natural.",
    slug: "pigmentacion-hidratacion-labios-mocoa",
  },
  {
    name: "Aclaramiento íntimo con tecnología láser",
    eyebrow: "Belleza y bienestar íntimo",
    desc: "Un tratamiento especializado con tecnología láser de nanosegundos, orientado a mejorar la apariencia de la pigmentación en zonas íntimas externas, mediante parámetros personalizados según las características y necesidades de cada piel.",
    slug: "aclaramiento-intimo-laser-mocoa",
  },
  {
    name: "Regeneración y revitalización capilar",
    eyebrow: "La ciencia detrás de un cabello saludable",
    desc: "Un enfoque personalizado para el cuidado del cuero cabelludo y la salud capilar, orientado a fortalecer el cabello, mejorar sus condiciones de crecimiento y favorecer su vitalidad mediante protocolos especializados según las necesidades de cada paciente.",
    slug: "tratamiento-capilar-caida-cabello-mocoa",
  },
];
