// Dataset geográfico de las 8 Provincias de Loreto para el Mapa de Oportunidades NEXORA

export const PROVINCES_DATA = [
  {
    id: "maynas",
    name: "Maynas",
    capital: "Iquitos",
    badge: "Centro Regional",
    description: "Capital departamental y núcleo de innovación educativa, centros de investigación biológica del Amazonas, universidades y laboratorios tecnológicos.",
    keyFocus: "Biotecnología, Inteligencia Artificial, Robótica y Educación Superior",
    activeOpportunitiesCount: 9,
    river: "Río Amazonas / Río Nanay",
    coordinates: { x: 58, y: 46 }, // Porcentaje en mapa SVG
    accent: "#35D7F2",
    highlightOpportunities: [
      { id: "opp-01", title: "Beca Semillero Amazónico STEM", tag: "Mujeres en STEM" },
      { id: "opp-02", title: "Bootcamp Juvenil de IA y Datos", tag: "Virtual / Presencial" },
      { id: "opp-03", title: "Fondo Semilla: Bio-Emprendimientos Jóvenes", tag: "Capital Semilla" }
    ]
  },
  {
    id: "alto-amazonas",
    name: "Alto Amazonas",
    capital: "Yurimaguas",
    badge: "Eje Agro-Sostenible",
    description: "La 'Perla del Huallaga', nexo de conexión multimodal entre la selva y la sierra con fuerte potencial en agronegocios sostenibles, bio-comercio y clubes juveniles.",
    keyFocus: "Agronomía Sostenible, Emprendimiento Juvenil y Becas de Pregrado",
    activeOpportunitiesCount: 7,
    river: "Río Huallaga",
    coordinates: { x: 30, y: 62 },
    accent: "#00C49F",
    highlightOpportunities: [
      { id: "opp-03", title: "Fondo Semilla: Bio-Emprendimientos Jóvenes", tag: "Emprendimiento" },
      { id: "opp-07", title: "Beca de Pregrado Excelencia Universitaria", tag: "Beca Integral" }
    ]
  },
  {
    id: "loreto-nauta",
    name: "Loreto (Nauta)",
    capital: "Nauta",
    badge: "Cuna del Amazonas",
    description: "Lugar donde confluyen el Marañón y el Ucayali para dar nacimiento al río Amazonas. Juventud comprometida con la protección de cuencas hídricas y turismo vivencial.",
    keyFocus: "Monitoreo de Calidad de Agua, Robótica Escolar y Liderazgo Ambiental",
    activeOpportunitiesCount: 6,
    river: "Confluencia Marañón - Ucayali",
    coordinates: { x: 48, y: 55 },
    accent: "#1769FF",
    highlightOpportunities: [
      { id: "opp-05", title: "Olimpiada Escolar de Robótica y Ciencias del Río", tag: "Ciencia" },
      { id: "opp-04", title: "Intercambio Juvenil 'Voces del Agua y la Amazonía'", tag: "Internacional" }
    ]
  },
  {
    id: "requena",
    name: "Requena",
    capital: "Requena",
    badge: "Atenas del Ucayali",
    description: "Histórica cuna de educadores, poetas e investigadores del oriente peruano. Gran vocación por la literatura, docencia intercultural y debates escolares.",
    keyFocus: "Escritura Creativa, Pedagogía Comunitaria y Diplomacia Juvenil",
    activeOpportunitiesCount: 5,
    river: "Río Ucayali / Río Tapiche",
    coordinates: { x: 54, y: 68 },
    accent: "#FFB703",
    highlightOpportunities: [
      { id: "opp-08", title: "Semillero de Escritura Creativa de la Selva", tag: "Literatura" },
      { id: "opp-06", title: "Academia de Mujeres Líderes Comunitarias", tag: "Liderazgo" }
    ]
  },
  {
    id: "ucayali-contamana",
    name: "Ucayali",
    capital: "Contamana",
    badge: "Mirador Natural",
    description: "Tierra de aguas termales, comunidades organizadas y jóvenes líderes en conservación de ecosistemas montañosos amazónicos y producción artesanal.",
    keyFocus: "Ecoturismo Sostenible, Liderazgo Indígena y Energías Limpias",
    activeOpportunitiesCount: 5,
    river: "Río Ucayali",
    coordinates: { x: 44, y: 82 },
    accent: "#9D4EDD",
    highlightOpportunities: [
      { id: "opp-09", title: "Concurso Nacional de Innovación en Energías Limpias", tag: "Concurso" },
      { id: "opp-06", title: "Academia de Mujeres Líderes Comunitarias", tag: "Empoderamiento" }
    ]
  },
  {
    id: "mariscal-ramon-castilla",
    name: "Mariscal Ramón Castilla",
    capital: "Caballococha",
    badge: "Frontera Viva",
    description: "Zona estratégica del Trapecio Amazónico compartida con Colombia y Brasil. Jóvenes multilingües con gran potencial en relaciones internacionales y comercio exterior.",
    keyFocus: "Intercambios Internacionales, Idiomas y Cooperación Transfronteriza",
    activeOpportunitiesCount: 6,
    river: "Río Amazonas (Bajo Amazonas)",
    coordinates: { x: 82, y: 62 },
    accent: "#FB8500",
    highlightOpportunities: [
      { id: "opp-04", title: "Intercambio Juvenil 'Voces del Agua y la Amazonía'", tag: "Internacional" },
      { id: "opp-10", title: "Cumbre Global de Jóvenes Científicas", tag: "Global" }
    ]
  },
  {
    id: "datem-del-maranon",
    name: "Datem del Marañón",
    capital: "San Lorenzo",
    badge: "Diversidad Cultural",
    description: "Territorio de vasta riqueza biocultural habitado por diversas nacionalidades indígenas (Awajún, Wampis, Kandoshi, Shawi). Proyectos de conservación y tele-educación.",
    keyFocus: "Saberes Ancestrales, Salud Comunitaria y Becas de Pregrado",
    activeOpportunitiesCount: 5,
    river: "Río Marañón / Río Pastaza",
    coordinates: { x: 20, y: 44 },
    accent: "#00C49F",
    highlightOpportunities: [
      { id: "opp-07", title: "Beca de Pregrado Excelencia Universitaria", tag: "Beca Completa" },
      { id: "opp-01", title: "Beca Semillero Amazónico STEM", tag: "Educación" }
    ]
  },
  {
    id: "putumayo",
    name: "Putumayo",
    capital: "San Antonio del Estrecho",
    badge: "Centinela Amazónico",
    description: "La provincia más septentrional de Loreto a lo largo de la frontera con Colombia. Juventud decidida a superar el aislamiento geográfico mediante tecnología satelital.",
    keyFocus: "Conectividad Digital, Monitoreo Ambiental y Liderazgo Juvenil",
    activeOpportunitiesCount: 4,
    river: "Río Putumayo",
    coordinates: { x: 62, y: 22 },
    accent: "#35D7F2",
    highlightOpportunities: [
      { id: "opp-02", title: "Bootcamp Juvenil de IA y Datos", tag: "Virtual" },
      { id: "opp-11", title: "Programa de Exploración Vocacional Primer Paso", tag: "Vocación" }
    ]
  }
];

export const NATIONAL_REGIONS_DATA = [
  {
    id: "macro-norte",
    name: "Macro Región Norte",
    coverage: "Piura, Lambayeque, La Libertad, Cajamarca, San Martín",
    opportunitiesCount: 14,
    focus: "Pasantías agroindustriales, olimpiadas matemáticas y ferias científicas del norte"
  },
  {
    id: "macro-centro",
    name: "Lima y Macro Centro",
    coverage: "Lima Metropolitana, Callao, Junín, Huánuco, Pasco, Ica",
    opportunitiesCount: 22,
    focus: "Becas universitarias de pregrado, hackathones nacionales e incubadoras de software"
  },
  {
    id: "macro-sur",
    name: "Macro Región Sur",
    coverage: "Arequipa, Cusco, Puno, Moquegua, Tacna, Apurímac",
    opportunitiesCount: 16,
    focus: "Retos de minería sostenible, robótica andina y voluntariados de conservación"
  },
  {
    id: "macro-oriente",
    name: "Amazonía Peruana",
    coverage: "Loreto, Ucayali, Madre de Dios, Amazonas",
    opportunitiesCount: 18,
    focus: "Fondos de bioeconomía amazónica, conservación de bosques y semilleros de biodiversidad"
  }
];

export const GLOBAL_HUBS_DATA = [
  {
    id: "americas",
    region: "América Latina y Norteamérica",
    programs: ["Youth Ambassadors", "Beca Alianza del Pacífico", "Pasantías en Costa Rica", "TechGirls"],
    benefits: "Pasajes, hospedaje y seguro médico cubiertos al 100%"
  },
  {
    id: "europa",
    region: "Europa",
    programs: ["Erasmus+ Jóvenes", "Conferencias de Cambio Climático en Alemania", "Becas de Pregrado en Francia"],
    benefits: "Fondos de viaje y estipendio de manutención mensual"
  },
  {
    id: "asia-pacifico",
    region: "Asia y Oceanía",
    programs: ["Cumbres Globales de Robótica en Japón", "Programas de Innovación Verde"],
    benefits: "Experiencias de inmersión cultural y tecnológica de alto impacto"
  }
];

