import lesdyPhoto1 from "@/assets/lesdy-experience-1.jpg";
import lesdyPhoto2 from "@/assets/lesdy-experience-2.jpg";
import lesdyPhoto3 from "@/assets/lesdy-experience-3.jpg";
import lesdyPhoto4 from "@/assets/lesdy-experience-4.jpg";

export type Review = {
  author: string;
  treatment: string;
  title: string;
  summary: string;
  text: string;
  photos?: { src: string; alt: string }[];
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
  },
];
