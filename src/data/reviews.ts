import lesdyPhoto1 from "@/assets/lesdy-experience-1.jpg";
import lesdyPhoto2 from "@/assets/lesdy-experience-2.jpg";
import lesdyPhoto3 from "@/assets/lesdy-experience-3.jpg";
import lesdyPhoto4 from "@/assets/lesdy-experience-4.jpg";
import lizettePhoto1 from "@/assets/lizette-experience-1.jpg";
import lizettePhoto2 from "@/assets/lizette-experience-2.jpg";
import lizettePhoto3 from "@/assets/lizette-experience-3.jpg";
import maylerPhoto1 from "@/assets/mayler-experience-1.jpg";
import maylerPhoto2 from "@/assets/mayler-experience-2.jpg";

export type Review = {
  author: string;
  treatment: string;
  title: string;
  summary: string;
  text: string;
  /** position: CSS object-position, para encuadrar el rostro en la miniatura. */
  photos?: { src: string; alt: string; position?: string }[];
  /** Video de la experiencia en el TikTok de Lorena. */
  videoUrl?: string;
};

export const REVIEWS: Review[] = [
  {
    author: "Lesdy",
    treatment: "Tratamiento especializado para el melasma",
    title: "Volví a ver mi rostro sin manchas",
    summary:
      "Durante años probé cremas y tratamientos sin ver cambios. En el Centro de Belleza Integral de Lorena recibí atención profesional y hoy me siento feliz de ver mi rostro más iluminado.",
    text: "Por muchos años tuve manchas. Utilicé cremas y tratamientos, pero seguían ahí. Un día llegué al lugar indicado: el Centro de Belleza Integral de Lorena Bahos. Gracias a su profesionalismo y atención, pude volver a ver mi rostro sin manchas, iluminado, y a quererme cada día más.",
    photos: [
      {
        src: lesdyPhoto1,
        alt: "Manchas en la piel del rostro de Lesdy, fotografía de su experiencia",
      },
      {
        src: lesdyPhoto2,
        alt: "Detalle de las manchas faciales de Lesdy, fotografía de su experiencia",
      },
      {
        src: lesdyPhoto3,
        alt: "Manchas faciales de Lesdy vistas desde otro ángulo",
      },
      {
        src: lesdyPhoto4,
        alt: "Retrato de Lesdy, clienta que comparte su experiencia",
      },
    ],
  },
  {
    author: "Lizette Cuaran",
    treatment: "Limpieza facial y cuidado de la piel",
    title: "Ahora me siento muy feliz",
    summary:
      "Tras años con manchas y una marca en el pómulo, una limpieza facial y los productos recomendados ayudaron a que mi piel se vea más humectada. Ahora me siento muy feliz.",
    text: "Llevaba 3 años con manchas en mi rostro que hacían que mi piel se viera sin brillo, apagada y triste. Además, después de una caída en moto, tenía una mancha muy notoria en el pómulo que me preocupaba mucho. Conocí el Centro de Belleza Integral de Lorena Bahos. Primero me realizó una limpieza facial y luego me recomendó unos productos maravillosos que me han ayudado a aclarar mi rostro y a tener la piel más humectada. Ahora me siento muy feliz. Recomiendo sus tratamientos y productos.",
    videoUrl: "https://www.tiktok.com/@lorenabahos.skin/video/7717536903616154886",
    photos: [
      {
        src: lizettePhoto1,
        alt: "Lizette durante su limpieza facial en el Centro de Belleza Integral",
        position: "center 40%",
      },
      {
        src: lizettePhoto2,
        alt: "Rostro de Lizette después de su limpieza facial",
      },
      {
        src: lizettePhoto3,
        alt: "Piel de Lizette más humectada tras el tratamiento",
      },
    ],
  },
  {
    author: "Mayler Ocampo",
    treatment: "Tratamiento integral para melasma y acné",
    title: "Recuperé la confianza en mi piel",
    summary:
      "Durante más de 12 años luché con melasma y acné. Con un enfoque integral, por fuera y por dentro, hoy veo cambios increíbles y he recuperado mi seguridad.",
    text: "Mi nombre es Mayler Ocampo, tengo 38 años y durante más de 12 años estuve luchando con problemas de melasma y acné en mi rostro. Durante todo ese tiempo probé innumerables tratamientos y productos, siempre con la ilusión de conseguir una piel sana, pero sin obtener los resultados que esperaba. Un día vi el proceso y los resultados de una amiga que se había realizado un tratamiento en Estética Lorena Bahos y decidí darme una nueva oportunidad. Aunque tenía mis dudas por tantas experiencias anteriores, quise confiar y comenzar este proceso. Desde el primer momento encontré un enfoque diferente: no se trataba solamente de tratar mi piel externamente, sino de trabajar también desde el interior para abordar el problema de una manera más integral. Hoy puedo decir que estoy feliz y muy agradecida. Los cambios que he visto en mi piel han sido increíbles y, más allá de los resultados físicos, he recuperado parte de la seguridad y la confianza que había perdido con el paso de los años. Quiero compartir mi experiencia porque sé que hay muchas personas que, como yo, llevan años intentando mejorar su piel y a veces terminan perdiendo la esperanza. Mi consejo es que se den la oportunidad de recibir una valoración, conocer su piel y ponerse en manos de profesionales que las acompañen en el proceso. Gracias, Lorena Bahos, por tu dedicación, tu profesionalismo y por ayudarme a recuperar la ilusión de verme y sentirme bien con mi piel. ¡Estoy feliz con mi proceso y con todo lo que hemos logrado!",
    videoUrl: "https://www.tiktok.com/@lorenabahos.skin/video/7605739793401629960",
    photos: [
      {
        src: maylerPhoto1,
        alt: "Mayler Ocampo antes del tratamiento, con melasma en el rostro",
        position: "center 30%",
      },
      {
        src: maylerPhoto2,
        alt: "Mayler Ocampo después del tratamiento, con la piel más uniforme",
        position: "center 25%",
      },
    ],
  },
];
