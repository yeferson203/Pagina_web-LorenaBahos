
const ADDRESS_ANSWER =
  "En el Centro de Belleza Integral de Mg. Lorena Bahos: Av. San Francisco, enseguida del ICBF, Edificio Fénix, piso 2, Mocoa, Putumayo. Agenda tu cita por WhatsApp.";

export type ServicePage = {
  slug: string;
  /** Nombre exacto del servicio (igual que en SERVICES); se usa en el mensaje de WhatsApp. */
  serviceName: string;
  /** Nombre corto para títulos, p. ej. "limpieza facial". */
  shortName: string;
  /** <title> y descripción para Google: incluyen lo que la gente busca + "Mocoa". */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  whatIsTitle: string;
  whatIs: string[];
  benefits: string[];
  forWhom: string[];
  steps: { title: string; text: string }[];
  aftercare: string[];
  faqs: { q: string; a: string }[];
  /** Autor de una experiencia de REVIEWS relacionada con este servicio. */
  reviewAuthor?: string;
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "limpieza-facial-hidratacion-profunda-mocoa",
    serviceName: "Limpieza facial profunda e hidratación",
    shortName: "limpieza facial",
    metaTitle: "Limpieza facial profunda e hidratación en Mocoa | Mg. Lorena Bahos",
    metaDescription:
      "Limpieza facial profunda e hidratación facial en Mocoa, Putumayo. Elimina impurezas, puntos negros y células muertas y devuelve a tu piel luminosidad y suavidad. Agenda tu valoración.",
    eyebrow: "Cuidado facial especializado · Mocoa, Putumayo",
    h1: "Limpieza facial profunda e hidratación en Mocoa",
    intro:
      "Un tratamiento facial que limpia tu piel en profundidad, retira impurezas y puntos negros, y le devuelve la hidratación que necesita para verse fresca, suave y luminosa. Cada sesión se adapta a tu tipo de piel después de una valoración personalizada.",
    whatIsTitle: "¿Qué es la limpieza facial profunda?",
    whatIs: [
      "La limpieza facial profunda es un procedimiento profesional que va más allá de la rutina diaria en casa. Retira la suciedad, el exceso de grasa, las células muertas y las impurezas que se acumulan en los poros y que con el tiempo opacan la piel o favorecen la aparición de puntos negros.",
      "Después de la limpieza, la piel recibe una hidratación profunda con activos elegidos según sus necesidades, para que recupere suavidad, elasticidad y un aspecto más luminoso.",
      "En el Centro de Belleza Integral de Mg. Lorena Bahos cada limpieza comienza con una valoración de tu piel, para elegir los productos y el protocolo que mejor se ajustan a ti.",
    ],
    benefits: [
      "Piel más limpia, con poros visiblemente más despejados.",
      "Reducción de puntos negros e impurezas.",
      "Rostro más luminoso, fresco y de textura más suave.",
      "Hidratación profunda que mejora la apariencia de la piel apagada o deshidratada.",
      "Prepara la piel para que aproveche mejor tus productos de cuidado en casa.",
      "Un momento de descanso y bienestar para ti.",
    ],
    forWhom: [
      "Personas con piel grasa o mixta, poros dilatados o puntos negros.",
      "Pieles opacas, deshidratadas o cansadas que necesitan recuperar luminosidad.",
      "Quienes quieren iniciar o mantener una rutina de cuidado facial profesional.",
      "Como preparación antes de un evento especial o de otros tratamientos faciales.",
    ],
    steps: [
      {
        title: "Valoración de tu piel",
        text: "Lorena revisa tu tipo de piel y lo que quieres mejorar para definir el protocolo de tu sesión.",
      },
      {
        title: "Limpieza y exfoliación",
        text: "Se retira el maquillaje, la grasa y las células muertas para dejar la piel lista para el tratamiento.",
      },
      {
        title: "Extracción de impurezas",
        text: "Se limpian los poros y se retiran puntos negros e impurezas de forma cuidadosa.",
      },
      {
        title: "Hidratación profunda",
        text: "Se aplican mascarilla y activos hidratantes según las necesidades de tu piel.",
      },
      {
        title: "Protección y recomendaciones",
        text: "Terminamos con protección solar y te explicamos cómo cuidar tu piel en casa.",
      },
    ],
    aftercare: [
      "Usa protector solar todos los días, aunque esté nublado.",
      "Evita el maquillaje el mismo día del tratamiento para dejar respirar la piel.",
      "No te expongas directamente al sol ni uses exfoliantes en los días siguientes.",
      "Mantén tu piel hidratada con los productos que te recomendemos.",
    ],
    faqs: [
      {
        q: "¿Cada cuánto debo hacerme una limpieza facial profunda?",
        a: "Depende de tu tipo de piel y de tus necesidades. Como referencia general suele recomendarse cada 4 a 6 semanas, pero en tu valoración te indicamos la frecuencia ideal para ti.",
      },
      {
        q: "¿La limpieza facial duele?",
        a: "Es un tratamiento cómodo y relajante. Durante la extracción de impurezas puedes sentir una leve molestia momentánea, que siempre cuidamos para que sea lo más suave posible.",
      },
      {
        q: "¿Sirve para piel grasa, seca o sensible?",
        a: "Sí. Cada sesión se adapta a tu tipo de piel: los productos y el protocolo se eligen según lo que encontramos en la valoración.",
      },
      {
        q: "¿Puedo maquillarme después de la limpieza facial?",
        a: "Lo ideal es esperar hasta el día siguiente para que la piel respire y aproveche la hidratación. Si tienes un evento, cuéntanos para planear la fecha de tu sesión.",
      },
      {
        q: "¿La limpieza facial quita las manchas?",
        a: "La limpieza deja la piel más limpia y luminosa, pero no es un tratamiento para manchas. Si tienes melasma o manchas, en la valoración te orientamos sobre el tratamiento especializado para tu caso.",
      },
      {
        q: "¿Dónde realizan la limpieza facial en Mocoa?",
        a: "En el Centro de Belleza Integral de Mg. Lorena Bahos: Av. San Francisco, enseguida del ICBF, Edificio Fénix, piso 2, Mocoa, Putumayo. Agenda tu cita por WhatsApp.",
      },
    ],
    reviewAuthor: "Lizette Cuaran",
  },
  {
    slug: "tratamiento-melasma-manchas-mocoa",
    serviceName: "Tratamiento especializado para el melasma",
    shortName: "tratamiento para el melasma",
    metaTitle: "Tratamiento para melasma y manchas en la cara en Mocoa | Mg. Lorena Bahos",
    metaDescription:
      "Tratamiento especializado para el melasma y las manchas en la piel en Mocoa, Putumayo. Protocolo personalizado para un tono más uniforme y luminoso. Agenda tu valoración.",
    eyebrow: "Cuidado avanzado para pieles con manchas · Mocoa",
    h1: "Tratamiento para el melasma y las manchas en Mocoa",
    intro:
      "Un abordaje personalizado para pieles con melasma y manchas, orientado a mejorar su apariencia y lograr un tono más uniforme y luminoso. Empezamos con una valoración para entender tu piel y diseñar el protocolo que necesitas.",
    whatIsTitle: "¿Qué es el melasma?",
    whatIs: [
      "El melasma es una pigmentación de la piel que aparece como manchas café o grisáceas, sobre todo en pómulos, frente, labio superior y mentón. Se relaciona con la exposición al sol, los cambios hormonales (embarazo, anticonceptivos) y la predisposición de cada piel.",
      "Es una condición que puede reaparecer, por eso no se trata con una sola sesión: requiere un protocolo constante, una buena rutina en casa y protección solar diaria.",
      "En el Centro de Belleza Integral de Mg. Lorena Bahos combinamos procedimientos en cabina y productos despigmentantes elegidos según tu tipo de piel y la profundidad de tus manchas.",
    ],
    benefits: [
      "Mejora progresiva de la apariencia de las manchas.",
      "Tono de piel más uniforme y luminoso.",
      "Protocolo diseñado para tu piel, no un tratamiento genérico.",
      "Acompañamiento durante todo el proceso.",
      "Una rutina en casa que te ayuda a mantener los resultados.",
    ],
    forWhom: [
      "Personas con melasma o manchas en el rostro.",
      "Manchas por sol, embarazo o marcas que quedaron después del acné.",
      "Quienes ya probaron cremas por su cuenta sin ver cambios.",
      "Pieles que necesitan un plan constante y acompañado.",
    ],
    steps: [
      { title: "Valoración", text: "Revisamos el tipo de mancha, su profundidad y tus hábitos de cuidado." },
      { title: "Plan personalizado", text: "Definimos el protocolo de cabina y la rutina en casa para tu piel." },
      { title: "Preparación de la piel", text: "Limpiamos y preparamos la piel para que reciba mejor el tratamiento." },
      { title: "Procedimiento", text: "Aplicamos la técnica o tecnología indicada para tu tipo de mancha." },
      { title: "Seguimiento", text: "Revisamos tu evolución en cada sesión y ajustamos el plan si hace falta." },
    ],
    aftercare: [
      "Usa protector solar todos los días y reaplícalo durante el día.",
      "Evita la exposición directa al sol y al calor intenso.",
      "Sigue la rutina en casa tal como te la indicamos.",
      "No uses productos nuevos sin consultarlo primero.",
    ],
    faqs: [
      {
        q: "¿El melasma se quita por completo?",
        a: "El melasma es una condición que puede controlarse y mejorar mucho, pero puede reaparecer con el sol o con cambios hormonales. Por eso el tratamiento incluye una rutina de mantenimiento.",
      },
      {
        q: "¿Cuántas sesiones necesito?",
        a: "Depende del tipo de mancha, su profundidad y la respuesta de tu piel. En la valoración te damos un plan estimado para tu caso.",
      },
      {
        q: "¿Cuándo empiezo a ver resultados?",
        a: "Los cambios suelen ser progresivos. La constancia en las sesiones y en la protección solar es lo que más influye en el resultado.",
      },
      {
        q: "¿Puedo hacerme el tratamiento si estoy embarazada?",
        a: "Algunos procedimientos y productos no se recomiendan durante el embarazo o la lactancia. Cuéntanos en la valoración para orientarte con seguridad.",
      },
      {
        q: "¿Dónde realizan el tratamiento para el melasma en Mocoa?",
        a: ADDRESS_ANSWER,
      },
    ],
    reviewAuthor: "Lesdy",
  },
  {
    slug: "rejuvenecimiento-facial-jato-de-plasma-mocoa",
    serviceName: "Rejuvenecimiento facial con Jato de Plasma",
    shortName: "rejuvenecimiento con Jato de Plasma",
    metaTitle: "Rejuvenecimiento facial con Jato de Plasma en Mocoa | Mg. Lorena Bahos",
    metaDescription:
      "Rejuvenecimiento facial con Jato de Plasma, tecnología brasileña, en Mocoa, Putumayo. Procedimiento no quirúrgico para mejorar la apariencia de la piel. Agenda tu valoración.",
    eyebrow: "Innovación brasileña · Mocoa, Putumayo",
    h1: "Rejuvenecimiento facial con Jato de Plasma en Mocoa",
    intro:
      "Tecnología de origen brasileño para cuidar tu piel y mejorar su apariencia sin cirugía. Un procedimiento preciso, con un protocolo personalizado según las necesidades de tu rostro.",
    whatIsTitle: "¿Qué es el Jato de Plasma?",
    whatIs: [
      "El Jato de Plasma es una tecnología desarrollada en Brasil que trabaja sobre la superficie de la piel con gran precisión, estimulando sus procesos naturales de renovación y reparación.",
      "Se usa en procedimientos no quirúrgicos orientados a mejorar la apariencia de la piel, como la textura, las líneas finas y la firmeza, siempre con un protocolo adaptado a cada paciente.",
      "Mg. Lorena Bahos se formó como profesional en Estética y Cosmética en Brasil, de donde trae esta tecnología y su forma de aplicarla.",
    ],
    benefits: [
      "Procedimiento no quirúrgico.",
      "Ayuda a mejorar la textura y la apariencia de la piel.",
      "Estimula los procesos naturales de renovación cutánea.",
      "Trabajo preciso en zonas específicas del rostro.",
      "Protocolo personalizado según tu piel.",
    ],
    forWhom: [
      "Personas que quieren mejorar la apariencia de líneas finas y textura.",
      "Quienes buscan una opción sin cirugía para cuidar su piel.",
      "Pieles con signos de cansancio o pérdida de firmeza.",
      "Siempre después de una valoración que confirme que es adecuado para ti.",
    ],
    steps: [
      { title: "Valoración", text: "Revisamos tu piel, tus expectativas y si el procedimiento es adecuado para ti." },
      { title: "Preparación", text: "Limpiamos la zona y la preparamos para mayor comodidad." },
      { title: "Aplicación", text: "Se aplica el Jato de Plasma con precisión en las zonas definidas." },
      { title: "Calma de la piel", text: "Aplicamos productos que ayudan a calmar y proteger la zona tratada." },
      { title: "Indicaciones", text: "Te explicamos los cuidados de los días siguientes para una buena recuperación." },
    ],
    aftercare: [
      "Es normal que aparezcan pequeñas costras: no las retires, se desprenden solas.",
      "Usa protector solar y evita el sol directo durante la recuperación.",
      "No apliques maquillaje en la zona hasta que te lo indiquemos.",
      "Sigue al pie de la letra las indicaciones que te damos al terminar.",
    ],
    faqs: [
      {
        q: "¿El Jato de Plasma es una cirugía?",
        a: "No. Es un procedimiento no quirúrgico: no hay cortes ni puntos.",
      },
      {
        q: "¿Duele?",
        a: "Preparamos la zona para que el procedimiento sea lo más cómodo posible. La sensación varía según la zona y cada persona.",
      },
      {
        q: "¿Cuánto dura la recuperación?",
        a: "Depende de la zona tratada y de tu piel. En la valoración te explicamos qué esperar en los días siguientes para que puedas planearlo.",
      },
      {
        q: "¿Cuántas sesiones necesito?",
        a: "Varía según lo que quieras mejorar y la respuesta de tu piel. Te damos un plan estimado en tu valoración.",
      },
      {
        q: "¿Dónde realizan el Jato de Plasma en Mocoa?",
        a: ADDRESS_ANSWER,
      },
    ],
  },
  {
    slug: "rejuvenecimiento-parpados-sin-cirugia-mocoa",
    serviceName: "Rejuvenecimiento y tensado de párpados",
    shortName: "rejuvenecimiento de párpados",
    metaTitle: "Rejuvenecimiento de párpados sin cirugía en Mocoa | Mg. Lorena Bahos",
    metaDescription:
      "Rejuvenecimiento y tensado de párpados sin cirugía en Mocoa, Putumayo, con tecnología brasileña. Mejora la apariencia del contorno de ojos. Agenda tu valoración.",
    eyebrow: "Tecnología avanzada para tu mirada · Mocoa",
    h1: "Rejuvenecimiento de párpados sin cirugía en Mocoa",
    intro:
      "Un procedimiento no quirúrgico con tecnología brasileña para mejorar la apariencia de la piel de los párpados y del contorno de ojos, y lograr una mirada más fresca y descansada.",
    whatIsTitle: "¿En qué consiste el tensado de párpados?",
    whatIs: [
      "Con los años, la piel de los párpados pierde firmeza y puede verse caída o con exceso de piel, lo que da a la mirada un aspecto cansado.",
      "Este procedimiento usa tecnología brasileña para favorecer la retracción de la piel de la zona y estimular sus procesos naturales de reparación y regeneración, sin cortes ni puntos.",
      "Antes de realizarlo hacemos una valoración del contorno de ojos para confirmar que es la opción adecuada para ti.",
    ],
    benefits: [
      "Procedimiento sin cirugía.",
      "Mejora la apariencia de la piel de los párpados.",
      "Mirada más fresca y descansada.",
      "Estimula la regeneración natural de la piel.",
    ],
    forWhom: [
      "Personas con párpados de apariencia caída o con exceso de piel leve a moderado.",
      "Quienes quieren rejuvenecer su mirada sin pasar por una cirugía.",
      "Siempre después de una valoración del contorno de ojos.",
    ],
    steps: [
      { title: "Valoración", text: "Revisamos la piel de tus párpados y te explicamos qué resultado es posible." },
      { title: "Preparación", text: "Limpiamos y preparamos la zona con cuidado." },
      { title: "Aplicación", text: "Aplicamos la tecnología con precisión sobre la piel del párpado." },
      { title: "Calma y protección", text: "Aplicamos productos que calman la zona tratada." },
      { title: "Indicaciones", text: "Te damos los cuidados para los días de recuperación." },
    ],
    aftercare: [
      "Es normal un poco de inflamación y pequeñas costras los primeros días: no las retires.",
      "Usa gafas de sol y evita la exposición directa al sol.",
      "No uses maquillaje en los ojos hasta que te lo indiquemos.",
      "Sigue las indicaciones de limpieza que te damos al terminar.",
    ],
    faqs: [
      {
        q: "¿Es una blefaroplastia?",
        a: "No. La blefaroplastia es una cirugía; este es un procedimiento no quirúrgico, sin cortes ni puntos.",
      },
      {
        q: "¿Cuánto tiempo de recuperación necesito?",
        a: "Los primeros días puede haber inflamación y pequeñas costras. En la valoración te explicamos qué esperar para que puedas planear tu sesión.",
      },
      {
        q: "¿Sirve para todos los casos de párpado caído?",
        a: "No en todos. Cuando el exceso de piel es muy marcado puede requerirse una valoración médica. Por eso siempre empezamos con una valoración.",
      },
      {
        q: "¿Dónde realizan el rejuvenecimiento de párpados en Mocoa?",
        a: ADDRESS_ANSWER,
      },
    ],
  },
  {
    slug: "eliminacion-verrugas-lesiones-piel-mocoa",
    serviceName: "Eliminación de lesiones cutáneas",
    shortName: "eliminación de lesiones",
    metaTitle: "Eliminación de verrugas y acrocordones en Mocoa | Mg. Lorena Bahos",
    metaDescription:
      "Eliminación de lesiones cutáneas benignas como verrugas y acrocordones en Mocoa, Putumayo, con tecnología brasileña. Agenda tu valoración.",
    eyebrow: "Tecnología brasileña y cuidado especializado · Mocoa",
    h1: "Eliminación de verrugas y acrocordones en Mocoa",
    intro:
      "Un procedimiento con tecnología brasileña para tratar lesiones cutáneas benignas, como verrugas y acrocordones, y lograr una piel de apariencia más uniforme y cuidada.",
    whatIsTitle: "¿Qué lesiones se pueden tratar?",
    whatIs: [
      "Tratamos lesiones benignas de la piel, como verrugas y acrocordones (esas pequeñas \"bolitas\" de piel que suelen salir en cuello, axilas o párpados).",
      "El procedimiento usa tecnología brasileña que trabaja con precisión sobre la lesión, cuidando la piel de alrededor.",
      "Antes de tratar cualquier lesión hacemos una valoración. Si una lesión cambia de color, tamaño o forma, te recomendamos consultar primero con un médico.",
    ],
    benefits: [
      "Piel de apariencia más limpia y uniforme.",
      "Procedimiento preciso y localizado.",
      "Sin cirugía.",
      "Más comodidad con la ropa y los accesorios cuando las lesiones están en el cuello o las axilas.",
    ],
    forWhom: [
      "Personas con acrocordones en cuello, axilas, párpados u otras zonas.",
      "Personas con verrugas benignas.",
      "Siempre después de una valoración de la lesión.",
    ],
    steps: [
      { title: "Valoración", text: "Revisamos cada lesión para confirmar que se puede tratar." },
      { title: "Preparación", text: "Limpiamos la zona para trabajar de forma segura." },
      { title: "Tratamiento", text: "Aplicamos la tecnología con precisión sobre cada lesión." },
      { title: "Protección", text: "Aplicamos productos que protegen la zona tratada." },
      { title: "Indicaciones", text: "Te explicamos cómo cuidar la piel mientras se recupera." },
    ],
    aftercare: [
      "Es normal que se forme una pequeña costra: no la retires, se cae sola.",
      "Mantén la zona limpia y seca.",
      "Protege la zona del sol mientras se recupera.",
      "Si notas algo fuera de lo normal, escríbenos.",
    ],
    faqs: [
      {
        q: "¿Qué es un acrocordón?",
        a: "Es una pequeña lesión benigna de piel, blanda y colgante, que suele aparecer en cuello, axilas o párpados.",
      },
      {
        q: "¿Duele?",
        a: "Preparamos la zona para que sea lo más cómodo posible. Al ser un procedimiento localizado, la molestia suele ser breve.",
      },
      {
        q: "¿Queda cicatriz?",
        a: "Depende del tamaño de la lesión, la zona y la piel de cada persona. Seguir los cuidados indicados ayuda a una mejor recuperación.",
      },
      {
        q: "¿Tratan lunares?",
        a: "Cualquier lunar o lesión que cambie de color, tamaño o forma debe valorarlo primero un médico. En la valoración te orientamos.",
      },
      {
        q: "¿Dónde realizan la eliminación de lesiones en Mocoa?",
        a: ADDRESS_ANSWER,
      },
    ],
  },
  {
    slug: "eliminacion-tatuajes-micropigmentacion-laser-mocoa",
    serviceName: "Eliminación de tatuajes y micropigmentación",
    shortName: "eliminación de tatuajes",
    metaTitle: "Eliminación de tatuajes y micropigmentación con láser en Mocoa | Mg. Lorena Bahos",
    metaDescription:
      "Eliminación de tatuajes y micropigmentación de cejas con láser Omer Smart de nanosegundos en Mocoa, Putumayo. Parámetros personalizados. Agenda tu valoración.",
    eyebrow: "Tecnología láser · Mocoa, Putumayo",
    h1: "Eliminación de tatuajes y micropigmentación con láser en Mocoa",
    intro:
      "Recupera la naturalidad de tu piel con tecnología láser Omer Smart de nanosegundos. Tratamos pigmentos de tatuajes y micropigmentaciones de cejas con parámetros ajustados al tipo, color y profundidad de cada pigmento.",
    whatIsTitle: "¿Cómo funciona la eliminación con láser?",
    whatIs: [
      "El láser de nanosegundos emite pulsos muy cortos de energía que fragmentan las partículas de pigmento de la piel. Luego el propio cuerpo se encarga de eliminar esos fragmentos de forma progresiva.",
      "Por eso el tatuaje o la micropigmentación se van aclarando sesión a sesión. El número de sesiones depende del color, la profundidad, la antigüedad del pigmento y la respuesta de tu piel.",
      "Usamos el láser Omer Smart y ajustamos los parámetros a cada caso, cuidando la piel en todo momento.",
    ],
    benefits: [
      "Aclaramiento progresivo de tatuajes y micropigmentaciones.",
      "Corrección de cejas micropigmentadas que ya no te gustan.",
      "Parámetros personalizados según el pigmento y tu piel.",
      "Tecnología láser de nanosegundos.",
    ],
    forWhom: [
      "Personas que quieren eliminar o aclarar un tatuaje.",
      "Quienes quieren corregir o retirar una micropigmentación de cejas.",
      "Quienes quieren aclarar un tatuaje antes de cubrirlo con uno nuevo.",
    ],
    steps: [
      { title: "Valoración", text: "Revisamos el color, el tamaño y la profundidad del pigmento." },
      { title: "Plan de sesiones", text: "Te damos un estimado de sesiones y el tiempo entre cada una." },
      { title: "Protección", text: "Usamos protección ocular y preparamos la zona." },
      { title: "Sesión de láser", text: "Aplicamos el láser con los parámetros definidos para tu caso." },
      { title: "Calma de la piel", text: "Aplicamos productos que calman la zona y te damos los cuidados." },
    ],
    aftercare: [
      "No expongas la zona al sol y usa protector solar.",
      "Mantén la zona limpia e hidratada con lo que te indicamos.",
      "No rasques ni retires costras si aparecen.",
      "Respeta el tiempo entre sesiones para que la piel se recupere.",
    ],
    faqs: [
      {
        q: "¿Cuántas sesiones necesito para eliminar un tatuaje?",
        a: "Depende del color, la profundidad, la antigüedad y el tamaño del tatuaje, y de cómo responda tu piel. En la valoración te damos un estimado para tu caso.",
      },
      {
        q: "¿Se pueden eliminar todos los colores?",
        a: "Los tonos oscuros suelen responder mejor; algunos colores claros pueden necesitar más sesiones. Lo revisamos en la valoración.",
      },
      {
        q: "¿Duele?",
        a: "Se siente como pequeños toques de calor en la piel. Cuidamos la comodidad durante toda la sesión.",
      },
      {
        q: "¿Cada cuánto son las sesiones?",
        a: "Se deja un tiempo de varias semanas entre sesiones para que la piel se recupere y el cuerpo elimine el pigmento. Te indicamos el tiempo exacto según tu caso.",
      },
      {
        q: "¿Dónde eliminan tatuajes con láser en Mocoa?",
        a: ADDRESS_ANSWER,
      },
    ],
  },
  {
    slug: "pigmentacion-hidratacion-labios-mocoa",
    serviceName: "Hidratación y pigmentación semipermanente de labios",
    shortName: "pigmentación de labios",
    metaTitle: "Hidratación y pigmentación de labios en Mocoa | Mg. Lorena Bahos",
    metaDescription:
      "Hidratación y pigmentación semipermanente de labios en Mocoa, Putumayo. Realza el tono natural de tus labios con un acabado delicado y natural. Agenda tu valoración.",
    eyebrow: "El arte de unos labios naturalmente bellos · Mocoa",
    h1: "Hidratación y pigmentación de labios en Mocoa",
    intro:
      "Un tratamiento que combina cuidado, revitalización y pigmentación semipermanente para realzar el tono natural de tus labios y darles una apariencia fresca, armoniosa y natural.",
    whatIsTitle: "¿En qué consiste?",
    whatIs: [
      "Primero cuidamos y revitalizamos los labios para mejorar su hidratación y textura. Luego aplicamos una pigmentación semipermanente que realza su tono natural.",
      "El color se elige contigo según el tono de tu piel y el resultado que buscas, siempre con un acabado delicado: la idea es que tus labios se vean bonitos sin parecer maquillados.",
      "Al ser semipermanente, el color se va aclarando con el tiempo y puede retocarse.",
    ],
    benefits: [
      "Labios con un tono más uniforme y definido.",
      "Apariencia más fresca e hidratada.",
      "Acabado natural y delicado.",
      "Menos necesidad de labial en el día a día.",
    ],
    forWhom: [
      "Personas con labios pálidos o de tono disparejo.",
      "Labios resecos o sin vitalidad.",
      "Quienes quieren verse arregladas con menos maquillaje.",
    ],
    steps: [
      { title: "Valoración", text: "Revisamos tus labios y elegimos contigo el tono ideal." },
      { title: "Preparación", text: "Limpiamos e hidratamos la zona." },
      { title: "Diseño", text: "Definimos la forma y el color respetando tus rasgos." },
      { title: "Pigmentación", text: "Aplicamos el pigmento de forma delicada y precisa." },
      { title: "Indicaciones", text: "Te explicamos los cuidados para que el color quede uniforme." },
    ],
    aftercare: [
      "Mantén los labios hidratados con el producto que te indicamos.",
      "Evita comidas muy calientes, picantes o ácidas los primeros días.",
      "No retires las pielecitas que se desprendan.",
      "Protege tus labios del sol.",
    ],
    faqs: [
      {
        q: "¿Cuánto dura la pigmentación de labios?",
        a: "Al ser semipermanente, el color se aclara con el tiempo. La duración depende de tu piel, tus hábitos y la exposición al sol.",
      },
      {
        q: "¿El color se ve natural?",
        a: "Sí. Elegimos el tono contigo para realzar el color natural de tus labios, con un acabado delicado.",
      },
      {
        q: "¿Es normal que el color se vea más intenso al principio?",
        a: "Sí, los primeros días el color suele verse más intenso y luego se asienta. Te explicamos todo el proceso en tu cita.",
      },
      {
        q: "¿Dónde hacen pigmentación de labios en Mocoa?",
        a: ADDRESS_ANSWER,
      },
    ],
  },
  {
    slug: "aclaramiento-intimo-laser-mocoa",
    serviceName: "Aclaramiento íntimo con tecnología láser",
    shortName: "aclaramiento íntimo",
    metaTitle: "Aclaramiento íntimo con láser en Mocoa | Mg. Lorena Bahos",
    metaDescription:
      "Aclaramiento de zonas íntimas externas con tecnología láser de nanosegundos en Mocoa, Putumayo. Atención privada y parámetros personalizados. Agenda tu valoración.",
    eyebrow: "Belleza y bienestar íntimo · Mocoa",
    h1: "Aclaramiento íntimo con láser en Mocoa",
    intro:
      "Un tratamiento con tecnología láser de nanosegundos para mejorar la apariencia de la pigmentación en zonas íntimas externas, con parámetros adaptados a tu piel y en un espacio privado y de total confianza.",
    whatIsTitle: "¿En qué consiste el aclaramiento íntimo?",
    whatIs: [
      "Es común que la piel de algunas zonas, como la ingle, las axilas o la zona íntima externa, tenga un tono más oscuro por el roce, los cambios hormonales o la depilación.",
      "Con tecnología láser de nanosegundos trabajamos sobre ese pigmento para mejorar su apariencia y lograr un tono más uniforme, ajustando los parámetros a las características de tu piel.",
      "Sabemos que es un tema delicado: la atención es privada, respetuosa y con total confidencialidad.",
    ],
    benefits: [
      "Tono de piel más uniforme en zonas íntimas externas.",
      "Más seguridad y comodidad contigo misma.",
      "Parámetros personalizados según tu piel.",
      "Atención privada y confidencial.",
    ],
    forWhom: [
      "Personas con pigmentación oscura en ingle, axilas o zona íntima externa.",
      "Quienes quieren sentirse más cómodas con su piel.",
      "Siempre después de una valoración.",
    ],
    steps: [
      { title: "Valoración privada", text: "Conversamos sobre lo que quieres mejorar y revisamos tu piel." },
      { title: "Plan de sesiones", text: "Te damos un estimado de sesiones según tu caso." },
      { title: "Preparación", text: "Preparamos la zona con cuidado y discreción." },
      { title: "Sesión de láser", text: "Aplicamos el láser con los parámetros definidos para ti." },
      { title: "Indicaciones", text: "Te explicamos los cuidados de los días siguientes." },
    ],
    aftercare: [
      "Usa ropa cómoda y holgada los días siguientes.",
      "Evita el roce intenso y la depilación en la zona hasta que te indiquemos.",
      "Mantén la zona limpia e hidratada con lo que te recomendamos.",
      "Respeta el tiempo entre sesiones.",
    ],
    faqs: [
      {
        q: "¿Cuántas sesiones se necesitan?",
        a: "Depende del tono de tu piel y de la respuesta al tratamiento. En la valoración te damos un estimado para tu caso.",
      },
      {
        q: "¿Duele?",
        a: "Se siente como pequeños toques de calor. Cuidamos tu comodidad durante toda la sesión.",
      },
      {
        q: "¿Es un tratamiento privado?",
        a: "Sí. La valoración y las sesiones se hacen en un espacio privado, con total respeto y confidencialidad.",
      },
      {
        q: "¿Dónde hacen aclaramiento íntimo en Mocoa?",
        a: ADDRESS_ANSWER,
      },
    ],
  },
  {
    slug: "tratamiento-capilar-caida-cabello-mocoa",
    serviceName: "Regeneración y revitalización capilar",
    shortName: "tratamiento capilar",
    metaTitle: "Tratamiento capilar para la caída del cabello en Mocoa | Mg. Lorena Bahos",
    metaDescription:
      "Regeneración y revitalización capilar en Mocoa, Putumayo. Protocolos personalizados para fortalecer el cabello y cuidar el cuero cabelludo. Agenda tu valoración.",
    eyebrow: "La ciencia detrás de un cabello saludable · Mocoa",
    h1: "Tratamiento capilar para la caída del cabello en Mocoa",
    intro:
      "Un enfoque personalizado para el cuidado del cuero cabelludo y la salud del cabello, orientado a fortalecerlo, mejorar sus condiciones de crecimiento y devolverle vitalidad.",
    whatIsTitle: "¿En qué consiste el tratamiento capilar?",
    whatIs: [
      "La caída del cabello, la falta de volumen o un cabello débil y sin brillo pueden tener muchas causas: estrés, cambios hormonales, alimentación, productos agresivos o el estado del cuero cabelludo.",
      "Empezamos con una valoración del cuero cabelludo y del cabello para entender tu caso, y con eso diseñamos un protocolo de sesiones en cabina y cuidados en casa.",
      "Cuando la caída tiene una causa médica, te recomendamos complementar con una consulta médica.",
    ],
    benefits: [
      "Cabello más fuerte y con más vitalidad.",
      "Cuero cabelludo más sano y equilibrado.",
      "Mejores condiciones para el crecimiento del cabello.",
      "Protocolo personalizado según tu caso.",
    ],
    forWhom: [
      "Personas con caída del cabello o cabello débil.",
      "Quienes notan menos volumen o un cabello sin brillo.",
      "Cuero cabelludo graso, seco o con descamación.",
    ],
    steps: [
      { title: "Valoración", text: "Revisamos tu cuero cabelludo y tu cabello para entender tu caso." },
      { title: "Plan personalizado", text: "Definimos las sesiones y la rutina en casa." },
      { title: "Limpieza del cuero cabelludo", text: "Preparamos la zona para que reciba mejor el tratamiento." },
      { title: "Tratamiento", text: "Aplicamos el protocolo indicado para tu cabello." },
      { title: "Seguimiento", text: "Revisamos tu evolución y ajustamos el plan si hace falta." },
    ],
    aftercare: [
      "Sigue la rutina en casa que te indicamos.",
      "Evita el calor excesivo de planchas y secadores.",
      "Usa productos suaves para tu cuero cabelludo.",
      "Sé constante con las sesiones: los resultados son progresivos.",
    ],
    faqs: [
      {
        q: "¿Cuándo se ven resultados?",
        a: "El cabello crece despacio, por eso los cambios se notan de forma progresiva con la constancia en las sesiones y los cuidados en casa.",
      },
      {
        q: "¿Cuántas sesiones necesito?",
        a: "Depende de tu caso. En la valoración te damos un plan estimado.",
      },
      {
        q: "¿Sirve para hombres y mujeres?",
        a: "Sí, el tratamiento se adapta a cada persona después de la valoración.",
      },
      {
        q: "¿Dónde hacen tratamientos capilares en Mocoa?",
        a: ADDRESS_ANSWER,
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
