// Dataset geográfico de las 8 Provincias de Loreto para el Mapa Interactivo NEXORA (Datos demostrativos)

export const PROVINCES_DATA = [
  {
    id: "maynas",
    name: "Maynas",
    capital: "Iquitos",
    badge: "Centro Regional",
    description: "Capital departamental y núcleo de innovación educativa, centros de investigación amazónica, universidades y clubes tecnológicos.",
    keyFocus: "Biotecnología, Startups Selva Tech y Liderazgo",
    activeOpportunitiesCount: 4,
    river: "Río Amazonas / Río Nanay",
    coordinates: { x: 58, y: 46 },
    accent: "#10B981",
    highlightOpportunities: [
      { id: "real-startup-peru", title: "StartUp Perú — Emprendimientos Innovadores", tag: "Oficial" },
      { id: "real-beca18", title: "Beca 18 — PRONABEC", tag: "Beca 100%" }
    ]
  },
  {
    id: "alto-amazonas",
    name: "Alto Amazonas",
    capital: "Yurimaguas",
    badge: "Eje Agro-Sostenible",
    description: "La 'Perla del Huallaga', nexo de conexión entre la selva y la sierra con gran potencial en bio-comercio, educación superior y clubes juveniles.",
    keyFocus: "Emprendimiento Juvenil y Becas de Pregrado",
    activeOpportunitiesCount: 3,
    river: "Río Huallaga",
    coordinates: { x: 30, y: 62 },
    accent: "#F5B731",
    highlightOpportunities: [
      { id: "real-startup-peru", title: "StartUp Perú — Emprendimientos Innovadores", tag: "ProInnóvate" },
      { id: "real-beca18", title: "Beca 18 — PRONABEC (Mod. Huallaga/CNA)", tag: "Beca" }
    ]
  },
  {
    id: "loreto-nauta",
    name: "Loreto (Nauta)",
    capital: "Nauta",
    badge: "Cuna del Amazonas",
    description: "Lugar donde confluyen el Marañón y el Ucayali. Juventud comprometida con el cuidado del agua, ciencia escolar y liderazgo ambiental.",
    keyFocus: "Ciencia Ambiental y Exploración Vocacional",
    activeOpportunitiesCount: 3,
    river: "Confluencia Marañón - Ucayali",
    coordinates: { x: 48, y: 55 },
    accent: "#34D399",
    highlightOpportunities: [
      { id: "real-concytec-eureka", title: "Feria Escolar Nacional EUREKA (CONCYTEC)", tag: "Ciencia" },
      { id: "real-youth-ambassadors", title: "Youth Ambassadors EE.UU.", tag: "Intercambio" }
    ]
  },
  {
    id: "requena",
    name: "Requena",
    capital: "Requena",
    badge: "Atenas del Ucayali",
    description: "Histórica cuna de educadores, poetas e investigadores del oriente peruano con gran vocación por la escritura creativa y la docencia.",
    keyFocus: "Escritura Creativa y Mujeres que Impulsan",
    activeOpportunitiesCount: 3,
    river: "Río Ucayali / Río Tapiche",
    coordinates: { x: 54, y: 68 },
    accent: "#F472B6",
    highlightOpportunities: [
      { id: "demo-opp-05", title: "Semillero de Escritura Creativa y Cuentacuentos", tag: "Mujeres" },
      { id: "demo-opp-02", title: "Programa de Exploración Vocacional", tag: "Liderazgo" }
    ]
  },
  {
    id: "ucayali-contamana",
    name: "Ucayali",
    capital: "Contamana",
    badge: "Mirador Natural",
    description: "Tierra de comunidades organizadas y jóvenes líderes en conservación amazónica, energías limpias y emprendimientos locales.",
    keyFocus: "Energías Limpias y Liderazgo Juvenil",
    activeOpportunitiesCount: 2,
    river: "Río Ucayali",
    coordinates: { x: 44, y: 82 },
    accent: "#A78BFA",
    highlightOpportunities: [
      { id: "demo-opp-06", title: "Concurso Nacional de Innovación en Energías Limpias", tag: "Concurso" },
      { id: "demo-opp-05", title: "Semillero de Escritura Creativa y Cuentacuentos", tag: "Cultura" }
    ]
  },
  {
    id: "mariscal-ramon-castilla",
    name: "Mariscal Ramón Castilla",
    capital: "Caballococha",
    badge: "Frontera Viva",
    description: "Zona estratégica del Trapecio Amazónico compartida con Colombia y Brasil. Jóvenes con gran potencial en intercambios y ciencia.",
    keyFocus: "Cumbres Globales e Intercambio Cultural",
    activeOpportunitiesCount: 3,
    river: "Río Amazonas (Bajo Amazonas)",
    coordinates: { x: 82, y: 62 },
    accent: "#FBBF24",
    highlightOpportunities: [
      { id: "real-alianza-pacifico", title: "Beca Alianza del Pacífico (PRONABEC)", tag: "Movilidad" },
      { id: "real-beca18", title: "Beca 18 — PRONABEC", tag: "Pregrado" }
    ]
  },
  {
    id: "datem-del-maranon",
    name: "Datem del Marañón",
    capital: "San Lorenzo",
    badge: "Diversidad Cultural",
    description: "Territorio de vasta riqueza biocultural. Jóvenes impulsando proyectos de conservación, identidad y acceso a educación superior.",
    keyFocus: "Becas Universitarias e Innovación Escolar",
    activeOpportunitiesCount: 2,
    river: "Río Marañón / Río Pastaza",
    coordinates: { x: 20, y: 44 },
    accent: "#38BDF8",
    highlightOpportunities: [
      { id: "real-beca18", title: "Beca 18 — Mod. Comunidad Nativa Amazónica", tag: "Beca CNA" },
      { id: "real-concytec-eureka", title: "Feria Escolar Nacional EUREKA", tag: "Escolar" }
    ]
  },
  {
    id: "putumayo",
    name: "Putumayo",
    capital: "San Antonio del Estrecho",
    badge: "Centinela Amazónico",
    description: "La provincia más septentrional de Loreto. Juventud decidida a conectar sus ideas con oportunidades virtuales y nacionales.",
    keyFocus: "Conectividad Digital y Ciencia Juvenil",
    activeOpportunitiesCount: 2,
    river: "Río Putumayo",
    coordinates: { x: 62, y: 22 },
    accent: "#34D399",
    highlightOpportunities: [
      { id: "real-onem-minedu", title: "Olimpiada Nacional Escolar de Matemática (ONEM)", tag: "Escolar" },
      { id: "real-concytec-eureka", title: "Clubes de Ciencia y Tecnología SIGECCYT", tag: "Nacional" }
    ]
  }
];

export const NATIONAL_REGIONS_DATA = [
  {
    id: "macro-oriente",
    name: "Amazonía Peruana",
    coverage: "Loreto, Ucayali, Madre de Dios, Amazonas",
    opportunitiesCount: 4,
    focus: "Startups Selva Tech, exploración vocacional y semilleros creativos (Demo)"
  },
  {
    id: "macro-centro",
    name: "Lima y Macro Centro",
    coverage: "Lima Metropolitana, Callao, Junín, Huánuco, Pasco",
    opportunitiesCount: 3,
    focus: "Becas de pregrado excelencia universitaria y concursos nacionales (Demo)"
  },
  {
    id: "macro-norte",
    name: "Macro Región Norte",
    coverage: "Piura, Lambayeque, La Libertad, Cajamarca, San Martín",
    opportunitiesCount: 2,
    focus: "Ferias escolares de energías limpias e intercambio estudiantil (Demo)"
  },
  {
    id: "macro-sur",
    name: "Macro Región Sur",
    coverage: "Arequipa, Cusco, Puno, Moquegua, Tacna",
    opportunitiesCount: 2,
    focus: "Innovación escolar en energías renovables y ciencia juvenil (Demo)"
  }
];

export const GLOBAL_HUBS_DATA = [
  {
    id: "americas",
    region: "América y Cumbres Virtuales",
    programs: ["Cumbre Global de Jóvenes Científicos (Demo)", "Redes de Bio-emprendimiento Juvenil"],
    benefits: "Acceso virtual abierto y certificación internacional de ejemplo"
  },
  {
    id: "europa",
    region: "Europa y Alianzas Académicas",
    programs: ["Programas de Intercambio Científico", "Semilleros de Investigación Juvenil"],
    benefits: "Espacios de mentoría e intercambio cultural (Referencial)"
  },
  {
    id: "asia-pacifico",
    region: "Innovación Verde Global",
    programs: ["Retos Internacionales de Energías Limpias", "Clubes de Robótica y Ciencia"],
    benefits: "Inspiración para soluciones sostenibles desde Loreto"
  }
];
