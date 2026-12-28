import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Blog de Mudanzas Buenos Aires | Guías y Consejos | Marino Mudanzas",
  description: "Guías prácticas sobre mudanzas en Buenos Aires: costos, embalaje, cómo elegir empresa, barrios y organización. Por expertos con más de 80 años de experiencia.",
  openGraph: {
    title: "Blog de Mudanzas Buenos Aires | Guías y Consejos | Marino Mudanzas",
    description: "Guías prácticas sobre mudanzas en Buenos Aires: costos, embalaje, cómo elegir empresa, barrios y organización. Por expertos con más de 80 años de experiencia.",
    url: "https://www.mudanzasmarino.com.ar/blog",
    siteName: "Marino Mudanzas",
    locale: "es_AR",
    type: "website",
  },
};

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ArrowRight } from "@/components/IconosBlog";

const articles = [
  { slug: "mudanzas-2-ambientes-buenos-aires", title: "Mudanza de 2 Ambientes en Buenos Aires: Precios y Tiempos 2026", excerpt: "¿Cuánto cuesta una mudanza de 2 ambientes en Buenos Aires? Precios reales, tiempos estimados por piso y ascensor, qué camión necesitás y checklist de preparación.", date: "2026-07-13" },
  { slug: "guia-mudanzas-buenos-aires", title: "Mudanzas en Buenos Aires: Guía Completa 2026", excerpt: "Todo lo que necesitás saber sobre mudanzas en CABA y GBA: tipos de servicio, costos orientativos, cómo elegir empresa, particularidades por barrio y preguntas frecuentes.", date: "2026-06-29" },
  { slug: "mudanzas-economicas-buenos-aires", title: "Mudanzas Económicas en Buenos Aires: Cómo Ahorrar sin Sacrificar Calidad", excerpt: "Qué factores determinan el costo de una mudanza, cómo comparar presupuestos correctamente y qué señales de alarma evitar en empresas demasiado baratas.", date: "2026-06-29" },
  { slug: "cuanto-tiempo-dura-una-mudanza", title: "¿Cuánto Tiempo Dura una Mudanza? Tiempos Reales por Tamaño", excerpt: "Estimaciones reales de cuánto tarda una mudanza según la cantidad de ambientes, el piso, el ascensor y el volumen de muebles. Guía práctica para planificar tu día.", date: "2026-06-29" },
  { slug: "mudanzas-monoambiente-buenos-aires", title: "Mudanzas de Monoambiente en Buenos Aires", excerpt: "Todo lo que necesitás saber para mudarte de un monoambiente en CABA. Costos, tiempos y por qué contratar una empresa incluso para mudanzas pequeñas.", date: "2026-06-29" },
  { slug: "que-preguntar-antes-de-contratar-mudanza", title: "8 Preguntas que Debés Hacer Antes de Contratar una Mudanza", excerpt: "Antes de firmar cualquier presupuesto, hacé estas preguntas clave. Cómo detectar empresas confiables, qué debe incluir el servicio y cómo evitar sorpresas el día de la mudanza.", date: "2026-06-25" },
  { slug: "cuanto-cuesta-mudanza-buenos-aires", title: "¿Cuánto cuesta una mudanza en Buenos Aires en 2026?", excerpt: "Descubrí los factores que afectan el precio de una mudanza y rangos de precios orientativos según el tamaño de tu vivienda.", date: "2026-04-22" },
  { slug: "checklist-mudanza", title: "Checklist de Mudanza Completo 2026", excerpt: "Todo lo que tenes que hacer 4 semanas antes, 1 semana antes y el dia de tu mudanza. Guia completa.", date: "2026-04-22" },
  { slug: "como-embalar-muebles-mudanza", title: "Cómo Embalar Muebles para una Mudanza", excerpt: "Guía completa con técnicas profesionales para embalar muebles, objetos frágiles y electrodomésticos antes de mudarte.", date: "2026-04-23" },
  { slug: "que-incluye-una-mudanza", title: "¿Qué Incluye un Servicio de Mudanza Profesional?", excerpt: "Todo lo que está incluido en un servicio de mudanza: embalaje, desarmado, carga, transporte, descarga y coordinación con el consorcio.", date: "2026-04-23" },
  { slug: "mudanzas-por-soga", title: "Mudanzas por Soga en Buenos Aires", excerpt: "Especialistas en elevar y descender muebles por el exterior cuando no entran por ascensor o escalera.", date: "2026-04-22" },
  { slug: "mudanzas-departamentos-buenos-aires", title: "Mudanzas de Departamentos en Buenos Aires", excerpt: "Todo lo que necesitas saber para hacer una mudanza de departamento en Buenos Aires. Consorcios, ascensores y soluciones para cada caso.", date: "2026-04-23" },
  { slug: "mudanzas-con-y-sin-ascensor", title: "Mudanzas con Ascensor y sin Ascensor en Buenos Aires", excerpt: "Todo sobre mudanzas en edificios con y sin ascensor. Tecnicas, soluciones por soga y como afecta el piso al costo.", date: "2026-04-23" },
  { slug: "empresa-mudanzas-confiable-buenos-aires", title: "Cómo Elegir una Empresa de Mudanzas Confiable en Buenos Aires", excerpt: "Qué verificar antes de contratar una empresa de mudanzas. Señales de alerta y preguntas clave para tomar la mejor decision.", date: "2026-04-23" },
  { slug: "fletes-buenos-aires", title: "Fletes en Buenos Aires", excerpt: "Servicio de fletes para trasladar muebles, electrodomesticos y objetos en CABA y GBA. Rapido, seguro y con presupuesto sin cargo.", date: "2026-04-23" },
  { slug: "mudanzas-oficinas-buenos-aires", title: "Mudanzas de Oficinas en Buenos Aires", excerpt: "Servicio especializado de mudanzas corporativas. Minimizamos el tiempo de inactividad de tu empresa con planificacion detallada.", date: "2026-04-23" },
  { slug: "guardamuebles-buenos-aires", title: "Guardamuebles en Buenos Aires: Todo lo que Necesitas Saber", excerpt: "Como funciona el guardamuebles, que incluye y cuando lo necesitas. Marino Mudanzas tiene guardamuebles en Flores, CABA.", date: "2026-04-22" },
  { slug: "mudanzas-larga-distancia-argentina", title: "Mudanzas de Larga Distancia en Argentina", excerpt: "Mudanzas exclusivas desde Buenos Aires a todo el pais y paises limitrofes. Sin cargas parciales, mayor seguridad y tiempos precisos.", date: "2026-04-23" },
  { slug: "como-organizar-mudanza-paso-a-paso", title: "Cómo organizar una mudanza paso a paso: guía completa", excerpt: "Checklist de 4 semanas antes de la mudanza, consejos de embalaje y qué llevar el primer día en tu nuevo hogar.", date: "2026-04-22" },
  { slug: "mudanzas-edificios-buenos-aires", title: "Mudanzas en edificios de Buenos Aires: todo lo que tenés que saber", excerpt: "Horarios permitidos, documentación necesaria, coordinación con el encargado y diferencias entre mudanzas con y sin ascensor.", date: "2026-04-22" },
  { slug: "mudanzas-con-mascotas", title: "Cómo Mudarse con Mascotas en Buenos Aires", excerpt: "Guía práctica para organizar la mudanza cuando tenés mascotas. Cómo reducir el estrés de tus animales y qué tener en cuenta el día del traslado.", date: "2026-04-22" },
  {slug:'mudanzas-palermo',title:'Mudanzas en Palermo Buenos Aires',excerpt:'Todo lo que necesitas saber para hacer una mudanza en Palermo. Consejos, permisos y por que elegirnos.',date:'2026-04-22'},
  {slug:'mudanzas-belgrano',title:'Mudanzas en Belgrano Buenos Aires',excerpt:'Servicio especializado de mudanzas en Belgrano. Conocemos cada edificio y cada particularidad del barrio.',date:'2026-04-22'},
  {slug:'mudanzas-caballito',title:'Mudanzas en Caballito Buenos Aires',excerpt:'Mudanzas en el barrio mas centrico de Buenos Aires. Coordinacion de permisos y acceso incluido.',date:'2026-04-22'},
  {slug:'mudanzas-recoleta',title:'Mudanzas en Recoleta Buenos Aires',excerpt:'Mudanzas en uno de los barrios mas exclusivos de Buenos Aires. Manejo de muebles de alto valor.',date:'2026-04-22'},
  {slug:'mudanzas-flores',title:'Mudanzas en Flores Buenos Aires',excerpt:'Nuestro barrio de origen desde hace más de 80 años. Conocemos cada calle y cada edificio de Flores.',date:'2026-04-22'},
  {slug:'mudanzas-almagro',title:'Mudanzas en Almagro Buenos Aires',excerpt:'Mudanzas en Almagro con mas de 80 anos de experiencia. Conocemos cada calle y edificio del barrio.',date:'2026-04-22'},
  {slug:'mudanzas-villa-urquiza',title:'Mudanzas en Villa Urquiza Buenos Aires',excerpt:'Servicio especializado de mudanzas en Villa Urquiza. Flota propia y personal capacitado.',date:'2026-04-22'},
  {slug:'mudanzas-san-telmo',title:'Mudanzas en San Telmo Buenos Aires',excerpt:'Experiencia en traslado de muebles antiguos y objetos de valor en el historico barrio de San Telmo.',date:'2026-04-22'},
  {slug:'mudanzas-boedo',title:'Mudanzas en Boedo Buenos Aires',excerpt:'Mudanzas en el tradicional barrio de Boedo. Eficiencia y cuidado en cada traslado.',date:'2026-04-22'},
  {slug:'mudanzas-villa-crespo',title:'Mudanzas en Villa Crespo Buenos Aires',excerpt:'Mudanzas en Villa Crespo, uno de los barrios que mas crece en Buenos Aires. Presupuesto sin cargo.',date:'2026-04-22'},
  {slug:'mudanzas-nunez',title:'Mudanzas en Nunez Buenos Aires',excerpt:'Barrio residencial exclusivo del norte de CABA cerca del rio.',date:'2026-04-22'},
  {slug:'mudanzas-colegiales',title:'Mudanzas en Colegiales Buenos Aires',excerpt:'Barrio bohemio entre Palermo y Belgrano con PHs y casas bajas.',date:'2026-04-22'},
  {slug:'mudanzas-villa-devoto',title:'Mudanzas en Villa Devoto Buenos Aires',excerpt:'Barrio familiar del oeste con casas amplias y calles arboladas.',date:'2026-04-22'},
  {slug:'mudanzas-liniers',title:'Mudanzas en Liniers Buenos Aires',excerpt:'Barrio vibrante del oeste con historia y diversidad cultural.',date:'2026-04-22'},
  {slug:'mudanzas-mataderos',title:'Mudanzas en Mataderos Buenos Aires',excerpt:'Barrio tradicional del sur de CABA con casas de familia amplias.',date:'2026-04-22'},
  {slug:'mudanzas-saavedra',title:'Mudanzas en Saavedra Buenos Aires',excerpt:'Servicio de mudanzas en Saavedra. Barrio residencial y arbolado del norte de CABA. Embalaje incluido y presupuesto sin cargo.',date:'2026-04-22'},
  {slug:'mudanzas-parque-patricios',title:'Mudanzas en Parque Patricios Buenos Aires',excerpt:'Servicio de mudanzas en Parque Patricios. Barrio del sur de CABA en plena transformación con el Distrito Tecnológico. Presupuesto sin cargo.',date:'2026-04-22'},
  {slug:'mudanzas-montserrat',title:'Mudanzas en Montserrat Buenos Aires',excerpt:'Servicio de mudanzas en Montserrat. Barrio histórico del centro de CABA. Experiencia en edificios de época. Presupuesto sin cargo.',date:'2026-04-22'},
  {slug:'mudanzas-vicente-lopez',title:'Mudanzas en Vicente Lopez GBA',excerpt:'Servicio de mudanzas en Vicente Lopez, Olivos, La Lucila y todo el partido. Mas de 80 anos de experiencia.',date:'2026-04-22'},
  {slug:'mudanzas-san-isidro',title:'Mudanzas en San Isidro GBA',excerpt:'Mudanzas en San Isidro, Beccar, Martinez y barrios privados. Manejo de mobiliario de alto valor.',date:'2026-04-22'},
  {slug:'mudanzas-san-fernando',title:'Mudanzas en San Fernando GBA',excerpt:'Servicio de mudanzas en San Fernando. Zona norte del GBA entre Tigre y Vicente López. Presupuesto sin cargo.',date:'2026-04-22'},
  {slug:'mudanzas-tigre',title:'Mudanzas en Tigre GBA',excerpt:'Mudanzas a Tigre, Nordelta y countries del partido. Experiencia en barrios privados y countries.',date:'2026-04-22'},
  {slug:'mudanzas-moron',title:'Mudanzas en Moron GBA',excerpt:'Mudanzas en Moron, Haedo y El Palomar. Eficiencia y cuidado en cada traslado del oeste del GBA.',date:'2026-04-22'},
  {slug:'mudanzas-hurlingham',title:'Mudanzas en Hurlingham GBA',excerpt:'Servicio de mudanzas en Hurlingham. Cubrimos todo el partido del oeste del GBA. Presupuesto sin cargo.',date:'2026-04-22'},
  {slug:'mudanzas-lanus',title:'Mudanzas en Lanus GBA',excerpt:'Mudanzas en Lanus Este, Lanus Oeste y Remedios de Escalada. Presupuesto sin cargo.',date:'2026-04-22'},
  {slug:'mudanzas-quilmes',title:'Mudanzas en Quilmes GBA',excerpt:'Servicio de mudanzas en Quilmes, Bernal y Berazategui. Mas de 80 anos de experiencia en el sur del GBA.',date:'2026-04-23'},
  {slug:'mudanzas-avellaneda',title:'Mudanzas en Avellaneda GBA',excerpt:'Mudanzas en Avellaneda y zona sur del GBA. Lindero con CABA, uno de los destinos mas frecuentes.',date:'2026-04-23'},
  {slug:'mudanzas-lomas-de-zamora',title:'Mudanzas en Lomas de Zamora GBA',excerpt:'Servicio de mudanzas en Lomas de Zamora. Cubrimos todo el partido del sur del GBA. Presupuesto sin cargo.',date:'2026-04-23'},
  {slug:'mudanzas-la-matanza',title:'Mudanzas en La Matanza GBA',excerpt:'Mudanzas en San Justo, Ramos Mejia y todo el partido de La Matanza. El partido mas poblado del GBA.',date:'2026-04-23'},
  {slug:'mudanzas-con-mascotas',title:'Mudanzas con Mascotas en Buenos Aires',excerpt:'Guía para hacer la mudanza más tranquila para tus mascotas. Consejos para perros, gatos y otras especies, y cómo reducir el estrés del traslado.',date:'2026-05-26'},
  {slug:'mudanzas-fin-de-mes',title:'Mudanzas a Fin de Mes en Buenos Aires',excerpt:'Todo lo que necesitas saber para organizarte cuando te mudas a fin de mes. La fecha mas demandada del mes y como reservar con anticipacion.',date:'2026-05-11'},
  {slug:'mudanzas-villa-del-parque',title:'Mudanzas en Villa del Parque Buenos Aires',excerpt:'Servicio de mudanzas en Villa del Parque. Experiencia en edificios sin ascensor, casas con jardin y PHs. Presupuesto sin cargo.',date:'2026-05-12'},
  {slug:'mudanzas-chacarita',title:'Mudanzas en Chacarita Buenos Aires',excerpt:'Servicio de mudanzas en Chacarita. Experiencia en edificios sin ascensor y calles angostas. Flota de distintos tamaños. Presupuesto sin cargo.',date:'2026-05-13'},
  {slug:'mudanzas-saavedra',title:'Mudanzas en Saavedra Buenos Aires',excerpt:'Servicio de mudanzas en Saavedra. Barrio residencial del norte de CABA con casas bajas y calles arboladas. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-13'},
  {slug:'mudanzas-parque-patricios',title:'Mudanzas en Parque Patricios Buenos Aires',excerpt:'Servicio de mudanzas en Parque Patricios. Distrito Tecnológico y barrio histórico del sur de CABA con edificios nuevos y casas de época. Presupuesto sin cargo.',date:'2026-07-21'},
  {slug:'mudanzas-montserrat',title:'Mudanzas en Montserrat Buenos Aires',excerpt:'Servicio de mudanzas en Montserrat. Barrio histórico del microcentro porteño con edificios patrimoniales, ascensores de reja y restricciones de tránsito. Presupuesto sin cargo.',date:'2026-07-21'},
  {slug:'mudanzas-hurlingham',title:'Mudanzas en Hurlingham GBA',excerpt:'Servicio de mudanzas en Hurlingham. Partido del oeste del GBA con casas de familia y buenos accesos desde el centro. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-21'},
  {slug:'mudanzas-pilar',title:'Mudanzas en Pilar GBA',excerpt:'Servicio de mudanzas en Pilar. Countries, barrios privados y zonas residenciales del norte del GBA. Experiencia en traslados de alto volumen. Presupuesto sin cargo.',date:'2026-05-21'},
  {slug:'mudanzas-san-fernando',title:'Mudanzas en San Fernando GBA',excerpt:'Servicio de mudanzas en San Fernando. Partido del norte del GBA con viviendas de alto nivel y acceso al delta. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-21'},
  {slug:'mudanzas-lomas-de-zamora',title:'Mudanzas en Lomas de Zamora GBA',excerpt:'Servicio de mudanzas en Lomas de Zamora. Uno de los partidos más poblados del sur del GBA. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-21'},
  {slug:'mudanzas-parque-chacabuco',title:'Mudanzas en Parque Chacabuco Buenos Aires',excerpt:'Servicio de mudanzas en Parque Chacabuco. Experiencia en casas de familia y edificios sin ascensor. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-13'},
  {slug:'mudanzas-paternal',title:'Mudanzas en Paternal Buenos Aires',excerpt:'Servicio de mudanzas en Paternal. Experiencia en casas de familia y edificios sin ascensor. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-13'},
  {slug:'mudanzas-villa-pueyrredon',title:'Mudanzas en Villa Pueyrredón Buenos Aires',excerpt:'Servicio de mudanzas en Villa Pueyrredón. Experiencia en casas de familia y edificios sin ascensor. Calles arboladas y tranquilas. Presupuesto sin cargo.',date:'2026-05-13'},
  {slug:'mudanzas-agronomia',title:'Mudanzas en Agronomía Buenos Aires',excerpt:'Servicio de mudanzas en Agronomía. Barrio tranquilo con predominio de casas bajas. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-13'},
  {slug:'mudanzas-villa-lugano',title:'Mudanzas en Villa Lugano Buenos Aires',excerpt:'Servicio de mudanzas en Villa Lugano. Experiencia en el sur de CABA con flota de distintos tamaños. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-13'},
  {slug:'mudanzas-balvanera',title:'Mudanzas en Balvanera Buenos Aires',excerpt:'Mudanzas en Balvanera, Once, Abasto y Congreso. Experiencia en edificios antiguos y alta densidad. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-13'},
  {slug:'mudanzas-floresta',title:'Mudanzas en Floresta Buenos Aires',excerpt:'Mudanzas en Floresta, barrio vecino a Flores nuestro lugar de origen. Calles tranquilas y arboladas. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-13'},
  {slug:'mudanzas-villa-santa-rita',title:'Mudanzas en Villa Santa Rita Buenos Aires',excerpt:'Servicio de mudanzas en Villa Santa Rita. Barrio tranquilo del oeste con predominio de casas bajas. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-14'},
  {slug:'mudanzas-monte-castro',title:'Mudanzas en Monte Castro Buenos Aires',excerpt:'Servicio de mudanzas en Monte Castro. Casas bajas y calles tranquilas del oeste de CABA. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-14'},
  {slug:'mudanzas-villa-luro',title:'Mudanzas en Villa Luro Buenos Aires',excerpt:'Servicio de mudanzas en Villa Luro. Experiencia en calles angostas y edificios de mediana altura. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-14'},
  {slug:'mudanzas-villa-general-mitre',title:'Mudanzas en Villa General Mitre Buenos Aires',excerpt:'Servicio de mudanzas en Villa General Mitre. Uno de los barrios más tranquilos de CABA. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-14'},
  {slug:'mudanzas-barracas',title:'Mudanzas en Barracas Buenos Aires',excerpt:'Servicio de mudanzas en Barracas. Barrio histórico del sur de CABA con lofts, edificios de época y nuevas torres. Presupuesto sin cargo.',date:'2026-05-14'},
  {slug:'mudanzas-constitucion',title:'Mudanzas en Constitución Buenos Aires',excerpt:'Servicio de mudanzas en Constitución. Barrio céntrico del sur con alta densidad de edificios. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-14'},
  {slug:'mudanzas-nueva-pompeya',title:'Mudanzas en Nueva Pompeya Buenos Aires',excerpt:'Servicio de mudanzas en Nueva Pompeya. Barrio tradicional del sur de CABA con casas bajas. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-14'},
  {slug:'mudanzas-villa-soldati',title:'Mudanzas en Villa Soldati Buenos Aires',excerpt:'Servicio de mudanzas en Villa Soldati. Alta densidad poblacional en el sur de CABA. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-14'},
  {slug:'mudanzas-villa-riachuelo',title:'Mudanzas en Villa Riachuelo Buenos Aires',excerpt:'Servicio de mudanzas en Villa Riachuelo. Barrio tranquilo del sur de CABA con predominio de casas bajas. Presupuesto sin cargo.',date:'2026-05-14'},
  {slug:'mudanzas-boca',title:'Mudanzas en La Boca Buenos Aires',excerpt:'Servicio de mudanzas en La Boca. Barrio histórico y colorido del sur de CABA. Experiencia en propiedades de época. Presupuesto sin cargo.',date:'2026-05-14'},
  {slug:'mudanzas-merlo',title:'Mudanzas en Merlo GBA',excerpt:'Servicio de mudanzas en Merlo. Cubrimos todo el partido incluyendo Libertad, Pontevedra y San Antonio de Padua. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-moreno',title:'Mudanzas en Moreno GBA',excerpt:'Servicio de mudanzas en Moreno. Cubrimos todo el partido incluyendo Francisco Álvarez, La Reja y Cuartel V. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-san-martin',title:'Mudanzas en San Martín GBA',excerpt:'Servicio de mudanzas en San Martín. Villa Ballester, José León Suárez y todo el partido. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-tres-de-febrero',title:'Mudanzas en Tres de Febrero GBA',excerpt:'Servicio de mudanzas en Tres de Febrero. Caseros, Ciudadela, El Palomar y todo el partido. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-berazategui',title:'Mudanzas en Berazategui GBA',excerpt:'Servicio de mudanzas en Berazategui. Hudson, Ranelagh y todo el partido. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-jose-c-paz',title:'Mudanzas en José C. Paz GBA',excerpt:'Servicio de mudanzas en José C. Paz. Cubrimos todo el partido del noroeste del GBA. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-malvinas-argentinas',title:'Mudanzas en Malvinas Argentinas GBA',excerpt:'Servicio de mudanzas en Malvinas Argentinas. Grand Bourg, Los Polvorines, Tortuguitas y todo el partido. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-esteban-echeverria',title:'Mudanzas en Esteban Echeverría GBA',excerpt:'Servicio de mudanzas en Esteban Echeverría. Monte Grande, El Jagüel y todo el partido del sur del GBA. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-florencio-varela',title:'Mudanzas en Florencio Varela GBA',excerpt:'Servicio de mudanzas en Florencio Varela. Bosques, Villa Brown y todo el partido del sur del GBA. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-ezeiza',title:'Mudanzas en Ezeiza GBA',excerpt:'Servicio de mudanzas en Ezeiza. Canning, Carlos Spegazzini y todo el partido. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-marcos-paz',title:'Mudanzas en Marcos Paz GBA',excerpt:'Servicio de mudanzas en Marcos Paz. Partido tranquilo del oeste del GBA con casas de familia. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-general-rodriguez',title:'Mudanzas en General Rodríguez GBA',excerpt:'Servicio de mudanzas en General Rodríguez. Partido en crecimiento del oeste del GBA. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-retiro',title:'Mudanzas en Retiro Buenos Aires',excerpt:'Servicio de mudanzas en Retiro. Barrio céntrico con edificios de alto nivel. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-villa-ortuzar',title:'Mudanzas en Villa Ortúzar Buenos Aires',excerpt:'Servicio de mudanzas en Villa Ortúzar. Barrio tranquilo del norte de CABA. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-versalles',title:'Mudanzas en Versalles Buenos Aires',excerpt:'Servicio de mudanzas en Versalles. Barrio exclusivo del oeste con calles sinuosas y casas de alto nivel. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-villa-real',title:'Mudanzas en Villa Real Buenos Aires',excerpt:'Servicio de mudanzas en Villa Real. Barrio tranquilo del oeste con predominio de casas bajas. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-lujan',title:'Mudanzas en Luján GBA',excerpt:'Servicio de mudanzas en Luján. Ciudad histórica del oeste del GBA a 70 km de Buenos Aires. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'mudanzas-zarate',title:'Mudanzas en Zárate GBA',excerpt:'Servicio de mudanzas en Zárate. Ciudad industrial del norte del GBA a orillas del Río Paraná. Presupuesto sin cargo.',date:'2026-05-15'},
  {slug:'como-calcular-volumen-mudanza',title:'¿Cómo calcular el volumen de una mudanza?',excerpt:'Guía práctica para calcular el volumen de tu mudanza y elegir el camión correcto. Tablas de referencia por tipo de vivienda y consejos de expertos.',date:'2026-05-15'},
  {slug:'como-preparar-electrodomesticos-mudanza',title:'Cómo Preparar los Electrodomésticos para una Mudanza',excerpt:'Guía paso a paso para desconectar y preparar heladera, lavarropas, TV y más antes de tu mudanza. Consejos para evitar roturas y daños.',date:'2026-05-21'},
  {slug:'mudanzas-con-ninos',title:'Cómo Mudarse con Niños en Buenos Aires',excerpt:'Consejos para hacer la transición más fácil para toda la familia. Cómo hablar con los chicos, involucrarlos en el proceso y facilitar la adaptación al nuevo hogar.',date:'2026-05-21'},
  {slug:'mudanzas-de-piano-buenos-aires',title:'Mudanzas de Piano en Buenos Aires',excerpt:'Especialistas en el traslado de pianos verticales y de cola. Equipamiento profesional, técnica segura y más de 80 años de experiencia en Buenos Aires.',date:'2026-05-26'},
  {slug:'que-no-transportan-las-empresas-de-mudanzas',title:'Qué No Transportan las Empresas de Mudanzas',excerpt:'Guía completa sobre objetos prohibidos en una mudanza: garrafas, joyas, mascotas, alimentos perecederos y más. Evitá sorpresas el día del traslado.',date:'2026-05-26'},
  {slug:'como-armar-cajas-mudanza',title:'Cómo Armar Cajas para Mudanza: Guía Completa',excerpt:'Técnicas profesionales para armar y empacar cajas correctamente. Cómo proteger objetos frágiles, elegir los materiales y organizar el contenido para una mudanza sin roturas.',date:'2026-05-28'},
  {slug:'mudanzas-express-buenos-aires',title:'Mudanzas Express en Buenos Aires',excerpt:'¿Necesitás mudarte con poco tiempo? Conocé cómo funciona el servicio de mudanza express en Buenos Aires, qué incluye y cómo coordinar una mudanza urgente en 24 a 48 horas.',date:'2026-05-28'},
  {slug:'mudanzas-tortuguitas',title:'Mudanzas en Tortuguitas, Malvinas Argentinas',excerpt:'Servicio de mudanzas en Tortuguitas, partido de Malvinas Argentinas. Más de 80 años de experiencia en el noroeste del GBA. Embalaje incluido y presupuesto sin cargo.',date:'2026-05-29'},
  {slug:'mudanzas-en-invierno',title:'Mudanzas en Invierno en Buenos Aires',excerpt:'Todo lo que necesitás saber para mudarte durante el invierno porteño. Ventajas de la temporada baja, cómo proteger tus muebles de la lluvia y qué hacer si el día de la mudanza está complicado.',date:'2026-06-02'},
  {slug:'primer-departamento-buenos-aires',title:'Primer Departamento en Buenos Aires: Guía para tu Primera Mudanza',excerpt:'Guía completa para independizarte en Buenos Aires. Checklist de lo que necesitás, cuánto cuesta la mudanza de un monoambiente y consejos para el primer día en tu nuevo hogar.',date:'2026-06-10'},
  {slug:'mudanzas-en-verano',title:'Mudanzas en Verano en Buenos Aires: Guía Completa',excerpt:'Todo lo que necesitás saber para mudarte en pleno verano porteño. Cómo manejar el calor, proteger tus plantas y electrodomésticos, y por qué reservar con anticipación en temporada alta.',date:'2026-06-10'},
  {slug:'como-entregar-departamento-alquilado',title:'Cómo Entregar un Departamento Alquilado en Buenos Aires',excerpt:'Guía paso a paso para la devolución de tu alquiler. Checklist de limpieza y reparaciones, cómo coordinar la mudanza de salida y qué hacer para recuperar tu depósito.',date:'2026-06-18'},
  {slug:'mudanzas-3-ambientes-buenos-aires',title:'Mudanza de 3 Ambientes en Buenos Aires: Costo y Guía 2026',excerpt:'¿Cuánto cuesta una mudanza de 3 ambientes en Buenos Aires? Rangos de precio, cuántos operarios se necesitan y cuánto tiempo demora. Guía completa 2026.',date:'2026-07-21'},
  {slug:'mudanzas-casa-completa-buenos-aires',title:'Mudanza de Casa Completa en Buenos Aires: Guía y Precios 2026',excerpt:'Todo lo que necesitás saber para organizar la mudanza de una casa completa en Buenos Aires. Precios, personal, camiones y consejos para una mudanza exitosa.',date:'2026-07-28'},
  {slug:'mudanzas-coghlan',title:'Mudanzas en Coghlan Buenos Aires',excerpt:'Servicio de mudanzas en Coghlan. Barrio tranquilo del norte de CABA con predominio de casas bajas y calles arboladas. Embalaje incluido y presupuesto sin cargo.',date:'2026-08-05'},
  {slug:'mudanzas-san-cristobal',title:"Mudanzas en San Cristóbal Buenos Aires",excerpt:"Servicio de mudanzas en San Cristóbal. Barrio obrero del sur de CABA con edificios de época y casas bajas. Embalaje incluido y presupuesto sin cargo.",date:'2026-08-31'},
  {slug:'mudanzas-san-nicolas',title:"Mudanzas en San Nicolás Buenos Aires",excerpt:"Mudanzas y traslados de oficinas en San Nicolás, el microcentro porteño. Coordinación con restricciones de tránsito y horarios permitidos. Presupuesto sin cargo.",date:'2026-09-07'},
  {slug:'mudanzas-parque-avellaneda',title:"Mudanzas en Parque Avellaneda Buenos Aires",excerpt:"Servicio de mudanzas en Parque Avellaneda. Barrio tranquilo del oeste de CABA con casas bajas y buen acceso vehicular. Embalaje incluido y presupuesto sin cargo.",date:'2026-09-14'},
  {slug:'mudanzas-parque-chas',title:"Mudanzas en Parque Chas Buenos Aires",excerpt:"Mudanzas en Parque Chas, el barrio de calles circulares único en CABA. Conocemos su particular diseño urbano. Embalaje incluido y presupuesto sin cargo.",date:'2026-09-21'},
  {slug:'mudanzas-velez-sarsfield',title:"Mudanzas en Vélez Sársfield Buenos Aires",excerpt:"Servicio de mudanzas en Vélez Sársfield. Barrio tranquilo del oeste de CABA con predominio de casas de familia. Embalaje incluido y presupuesto sin cargo.",date:'2026-09-28'},
  {slug:'mudanzas-general-paz',title:"Mudanzas en General Paz Buenos Aires",excerpt:"Servicio de mudanzas en General Paz. Barrio tranquilo del sur de CABA con casas bajas y buen acceso vehicular. Embalaje incluido y presupuesto sin cargo.",date:'2026-10-12'},
  {slug:'mudanzas-puerto-madero',title:"Mudanzas en Puerto Madero Buenos Aires",excerpt:"Mudanzas en el barrio más exclusivo de Buenos Aires. Torres premium, consorcios estrictos y logística de alto nivel. Servicio a medida y presupuesto sin cargo.",date:'2026-10-19'},
  {slug:'mudanzas-departamento-2-ambientes-buenos-aires',title:"Mudanza de 2 Ambientes en Buenos Aires: Costo y Guía 2026",excerpt:"¿Cuánto cuesta una mudanza de 2 ambientes en Buenos Aires? Precios orientativos, personal necesario y tiempos estimados. Guía completa 2026.",date:'2026-10-26'},
  {slug:'como-mudarse-solo-buenos-aires',title:"Cómo Mudarse Solo en Buenos Aires: Guía Completa",excerpt:"Guía para tu primera mudanza en solitario en Buenos Aires. Checklist, costos, qué necesitás para tu primer departamento y cómo organizarte sin estrés.",date:'2026-11-02'},
  {slug:'mudanzas-urgentes-buenos-aires',title:"Mudanzas Urgentes en Buenos Aires: Servicio en 24 a 48 Horas",excerpt:"¿Necesitás mudarte con urgencia? Cómo funciona el servicio de mudanza urgente en Buenos Aires, qué se puede coordinar en 24 a 48 horas y cuánto sale.",date:'2026-11-09'},
  {slug:'cuando-es-mejor-mudarse-buenos-aires',title:"¿Cuándo es Mejor Mudarse en Buenos Aires?",excerpt:"Análisis de los mejores días, semanas y meses para mudarse en Buenos Aires. Cómo evitar el caos de fin de mes y qué temporadas tienen precios más bajos.",date:'2026-11-16'},
  {slug:'mudanzas-fin-de-ano-buenos-aires',title:"Mudanzas en Diciembre y Fin de Año en Buenos Aires",excerpt:"Todo lo que necesitás saber para mudarte en diciembre o enero en Buenos Aires. Temporada alta, calor extremo y cómo reservar con anticipación.",date:'2026-11-23'},
  {slug:'mudanza-monoambiente-buenos-aires',title:"Mudanza de Monoambiente en Buenos Aires: Precios y Guía 2026",excerpt:"¿Cuánto cuesta la mudanza de un monoambiente en Buenos Aires? El traslado más pequeño, qué entra en un utilitario y cómo organizarte en pocas horas.",date:'2026-12-01'},
  {slug:'cuanto-tarda-una-mudanza-buenos-aires',title:"¿Cuánto Tarda una Mudanza en Buenos Aires?",excerpt:"Tiempos reales por tamaño de vivienda: monoambiente, 2, 3 y 4 ambientes. Factores que aceleran o retrasan la mudanza y cómo estimarlo con precisión.",date:'2026-12-08'},
  {slug:'diferencias-flete-y-mudanza-buenos-aires',title:"Diferencias entre Flete y Mudanza en Buenos Aires",excerpt:"¿Flete o mudanza completa? Explicamos qué incluye cada servicio, cuándo conviene uno u otro y cómo afecta el precio final.",date:'2026-12-15'},
  {slug:'mudanzas-en-fin-de-semana-buenos-aires',title:"Mudanzas en Fin de Semana en Buenos Aires",excerpt:"Ventajas de mudarse un sábado o domingo en Buenos Aires: menos tráfico, consorcios más flexibles y mayor disponibilidad de fechas.",date:'2026-12-21'},
  {slug:'mudanzas-con-plantas-buenos-aires',title:"Cómo Transportar Plantas en una Mudanza en Buenos Aires",excerpt:"Guía para mover tus plantas sin que sufran en la mudanza. Cómo embalar macetas, qué plantas aguantan el camión y qué hacer con las más delicadas.",date:'2026-12-28'},
];

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Artículos de Mudanzas - Marino Mudanzas",
  "url": "https://www.mudanzasmarino.com.ar/blog",
  "itemListElement": articles.map((article, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "url": `https://www.mudanzasmarino.com.ar/blog/${article.slug}`,
    "name": article.title,
  })),
};

export default function Blog() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
              Consejos de Mudanza
            </h1>
            <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
              Guías prácticas y consejos de nuestros expertos con más de 80 años de experiencia en mudanzas.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {articles.map((article) => (
              <Link key={article.slug} href={`/blog/${article.slug}`} className="bg-card rounded-xl border border-border p-6 hover:shadow-lg hover:border-gold/40 transition-all group">
                <time className="font-body text-sm text-muted-foreground">{new Date(article.date).toLocaleDateString("es-AR", { year: "numeric", month: "long", day: "numeric" })}</time>
                <h2 className="font-display text-xl font-bold text-foreground mt-2 mb-3 group-hover:text-gold transition-colors">{article.title}</h2>
                <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4">{article.excerpt}</p>
                <span className="flex items-center gap-1 font-body text-gold font-semibold text-sm">Leer más <ArrowRight className="w-4 h-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};
