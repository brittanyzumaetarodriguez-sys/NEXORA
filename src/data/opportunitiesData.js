// Catálogo de oportunidades de NEXORA
// Combina programas reales verificados del Perú y el mundo (PRONABEC, CONCYTEC, ProInnóvate, Embajada EE.UU.)
// junto con convocatorias modelo de demostración para la región Loreto.

export const OPPORTUNITIES_DATA = [
  {
    id: "real-beca18",
    isDemo: false,
    featured: true,
    title: "Beca 18 — PRONABEC (Beca Integral Nacional)",
    shortDescription: "Beca 100% cubierta para estudiar una carrera universitaria o técnica en instituciones licenciadas del Perú.",
    description: "Programa insignia del Estado peruano administrado por PRONABEC (MINEDU) para jóvenes de alto rendimiento académico y escasos recursos económicos o en situación de vulnerabilidad. Incluye modalidades especiales para Comunidades Nativas Amazónicas (CNA), EIB y Huallaga.",
    category: "Becas y educación",
    programType: "Beca de Pregrado",
    ageGroup: "15–17 años",
    location: "Perú",
    modality: "Presencial",
    deadline: "Según cronograma anual PRONABEC",
    institution: "PRONABEC — Ministerio de Educación del Perú",
    illustrationKey: "scholarship",
    imageUrl: "",
    benefits: [
      "Cobertura total de matrícula, pensiones, examen de admisión y titulación",
      "Subvención mensual para alimentación, alojamiento y movilidad local/interprovincial",
      "Entrega de laptop o equipo de cómputo y materiales de estudio",
      "Modalidades focalizadas: Ordinaria, Comunidad Nativa Amazónica (CNA) y EIB"
    ],
    requirements: [
      "Tener nacionalidad peruana y estar cursando o haber culminado secundaria",
      "Acreditar alto rendimiento académico (tercio o medio superior según modalidad)",
      "Menor de 22 años en modalidad Ordinaria (sin límite de edad en CNA, EIB y Repared)",
      "Ingresar a una universidad o instituto elegible por PRONABEC"
    ],
    documents: [
      "DNI vigente",
      "Certificado de estudios secundarios / SIAGIE",
      "Constancia de ingreso a IES elegible (etapa de selección)",
      "Acreditación socioeconómica SISFOH o constancia de comunidad amazónica"
    ],
    officialLink: "https://www.gob.pe/pronabec"
  },
  {
    id: "real-youth-ambassadors",
    isDemo: false,
    featured: true,
    title: "Youth Ambassadors (Jóvenes Embajadores EE.UU.)",
    shortDescription: "Intercambio 100% financiado en Estados Unidos para escolares líderes de secundaria comprometidos con su comunidad.",
    description: "Iniciativa del Departamento de Estado de los Estados Unidos impulsada en el Perú por su Embajada junto a World Learning. Combina un intercambio intensivo de 2 a 3 semanas en EE.UU. con la ejecución de un proyecto comunitario en tu región al retornar.",
    category: "Liderazgo",
    programType: "Programa Vocacional",
    ageGroup: "15–17 años",
    location: "Internacional",
    modality: "Presencial",
    deadline: "Convocatoria anual (1er trimestre)",
    institution: "Embajada de EE.UU. en Perú & World Learning",
    illustrationKey: "vocational",
    imageUrl: "/images/opp-vocational.jpg",
    benefits: [
      "100% financiado: pasajes aéreos internacionales, alojamiento y alimentación",
      "Estancia cultural con familias anfitrionas en Estados Unidos y seguro médico",
      "Talleres de liderazgo juvenil, participación ciudadana y proyecto social",
      "Mentoría de 10 meses para implementar tu iniciativa comunitaria en Loreto"
    ],
    requirements: [
      "Tener entre 15 y 17 años al momento del viaje y ser ciudadano peruano",
      "Estar cursando 4° de secundaria con buen rendimiento académico",
      "Demostrar liderazgo activo en actividades escolares o comunitarias",
      "Nociones comunicativas del idioma inglés"
    ],
    documents: [
      "Formulario oficial en línea",
      "Ensayos breves de liderazgo y motivación",
      "Cartas de recomendación escolar/comunitaria",
      "Autorización de padres o tutores"
    ],
    officialLink: "https://pe.usembassy.gov"
  },
  {
    id: "real-startup-peru",
    isDemo: false,
    featured: true,
    title: "StartUp Perú — Emprendimientos Innovadores",
    shortDescription: "Capital semilla no reembolsable de hasta S/ 67,000 de ProInnóvate para startups con prototipo validado.",
    description: "Concurso nacional de ProInnóvate (Ministerio de la Producción) que cofinancia emprendimientos dinámicos e innovadores con un Producto Mínimo Viable (PMV) ya probado con usuarios reales, ideal para startups amazónicas de bioeconomía o tecnología.",
    category: "Emprendimiento",
    programType: "Incubadora / Startup",
    ageGroup: "18–28 años",
    location: "Perú",
    modality: "Híbrida",
    deadline: "Según bases vigentes en Inngenius",
    institution: "ProInnóvate — Ministerio de la Producción",
    illustrationKey: "startup",
    imageUrl: "/images/opp-startup.jpg",
    benefits: [
      "Hasta S/ 67,000 en Recursos No Reembolsables (RNR): S/ 60,000 ejecución + S/ 7,000 incubadora",
      "Cofinanciamiento estatal de hasta el 70% del valor del proyecto",
      "Acompañamiento obligatorio con incubadoras y aceleradoras de la red nacional"
    ],
    requirements: [
      "Equipo de 2 a 4 personas mayores de edad con al menos 1 integrante al 100%",
      "Contar con Producto Mínimo Viable (PMV) con tracción o validación inicial",
      "Líder emprendedor peruano o residente legal; socios con mínimo 51% de participación"
    ],
    documents: [
      "Postulación en plataforma Inngenius de ProInnóvate",
      "Video pitch y presentación de modelo de negocio",
      "DNI o RUC activo (hasta 18 meses de antigüedad para empresas jóvenes)"
    ],
    officialLink: "https://startup.proinnovate.gob.pe"
  },
  {
    id: "real-concytec-eureka",
    isDemo: false,
    featured: true,
    title: "Feria Escolar Nacional EUREKA & Clubes de Ciencia",
    shortDescription: "El mayor certamen escolar de indagación científica y soluciones tecnológicas organizado por MINEDU y CONCYTEC.",
    description: "Competencia oficial por etapas (Colegio, UGEL, Regional y Nacional en Perú con Ciencia) donde estudiantes de primaria y secundaria presentan investigaciones científicas, soluciones tecnológicas o indagación cualitativa guiados por un docente asesor.",
    category: "Concursos y experiencias",
    programType: "Concurso Escolar",
    ageGroup: "12–14 años",
    location: "Loreto",
    modality: "Presencial",
    deadline: "Calendario escolar anual MINEDU",
    institution: "MINEDU & CONCYTEC (Red SIGECCYT)",
    illustrationKey: "contest",
    imageUrl: "/images/opp-contest.jpg",
    benefits: [
      "Representación oficial de Loreto en la etapa nacional «Perú con Ciencia»",
      "Acreditación ante la Red Nacional de Clubes de Ciencia y Tecnología (SIGECCYT)",
      "Capacitaciones, campamentos científicos y constancias oficiales"
    ],
    requirements: [
      "Estudiantes matriculados en EBR (primaria o secundaria) de colegios públicos o privados",
      "Contar con un docente asesor perteneciente a la institución educativa",
      "Presentar proyecto en indagación científica, solución tecnológica o cualitativa"
    ],
    documents: [
      "Informe del proyecto científico o tecnológico según bases EUREKA",
      "Cuaderno de campo",
      "Registro del club en SIGECCYT / Resolución Directoral escolar"
    ],
    officialLink: "https://www.gob.pe/concytec"
  },
  {
    id: "real-alianza-pacifico",
    isDemo: false,
    featured: false,
    title: "Beca Alianza del Pacífico — Movilidad Universitaria",
    shortDescription: "Intercambio presencial de un semestre en Chile, Colombia o México con manutención, pasajes y seguro cubiertos.",
    description: "Programa de cooperación académica gestionado por PRONABEC en el Perú para que estudiantes universitarios de pregrado realicen una estancia académica en universidades en convenio de Chile, Colombia o México en áreas STEM, medio ambiente y gestión.",
    category: "Becas y educación",
    programType: "Beca de Pregrado",
    ageGroup: "18–28 años",
    location: "Internacional",
    modality: "Presencial",
    deadline: "Convocatoria anual 1er semestre",
    institution: "PRONABEC & Alianza del Pacífico",
    illustrationKey: "scholarship",
    imageUrl: "",
    benefits: [
      "Manutención mensual para alojamiento, alimentación y movilidad local",
      "Pasajes aéreos internacionales de ida y vuelta en clase económica",
      "Seguro médico y de accidentes durante toda la estancia académica"
    ],
    requirements: [
      "Ser estudiante regular peruano en universidad elegible (tercio superior)",
      "Contar con carta de aceptación definitiva de la universidad de destino",
      "Autorización de convalidación de créditos por la universidad de origen"
    ],
    documents: [
      "Carta de aceptación de la IES en Chile, Colombia o México",
      "Carta de motivación, CV y recomendaciones académicas",
      "Carta de compromiso de retorno y certificado de salud"
    ],
    officialLink: "https://www.gob.pe/pronabec"
  },
  {
    id: "demo-opp-01",
    isDemo: true,
    featured: true,
    title: "Cumbre Global de Jóvenes Científicos",
    shortDescription: "Encuentro internacional de ciencia, investigación escolar y proyectos sostenibles para jóvenes.",
    description: "Convocatoria demostrativa diseñada para ilustrar una cumbre juvenil donde adolescentes presentan proyectos científicos orientados al cuidado del agua, biodiversidad amazónica y tecnología limpia.",
    category: "Tecnología y ciencia",
    programType: "Cumbre / Conferencia",
    ageGroup: "14–19 años",
    location: "Internacional",
    modality: "Virtual",
    deadline: "Ejemplo referencial (Demo)",
    institution: "Red Científica Juvenil (Ejemplo Demo)",
    illustrationKey: "science",
    imageUrl: "",
    benefits: [
      "Acceso a charlas magistrales y mentorías científicas (ejemplo)",
      "Certificado digital de participación internacional (ejemplo)"
    ],
    requirements: [
      "Tener entre 14 y 19 años (ejemplo)",
      "Contar con una idea o proyecto escolar de investigación"
    ],
    documents: [
      "Resumen del proyecto en PDF (máx. 2 páginas)",
      "Autorización simple de apoderado para menores de edad"
    ],
    officialLink: "#convocatoria-demo"
  },
  {
    id: "demo-opp-02",
    isDemo: true,
    featured: false,
    title: "Programa de Exploración Vocacional",
    shortDescription: "Descubre tu vocación profesional con mentorías prácticas y talleres guiados en Loreto.",
    description: "Programa modelo enfocado en acompañar a estudiantes de secundaria de Loreto para explorar carreras STEM, humanidades, gestión ambiental y habilidades de liderazgo.",
    category: "Liderazgo",
    programType: "Programa Vocacional",
    ageGroup: "15–17 años",
    location: "Loreto",
    modality: "Presencial",
    deadline: "Ejemplo referencial (Demo)",
    institution: "Iniciativa Vocacional Amazónica (Ejemplo Demo)",
    illustrationKey: "vocational",
    imageUrl: "/images/opp-vocational.jpg",
    benefits: [
      "Talleres vivenciales de orientación vocacional y proyecto de vida (ejemplo)",
      "Acompañamiento grupal con profesionales de la región (ejemplo)"
    ],
    requirements: [
      "Estudiantes de 15 a 17 años residentes en Loreto (ejemplo)",
      "Cursar 4° o 5° de secundaria"
    ],
    documents: [
      "Ficha de postulación básica",
      "Constancia escolar simple"
    ],
    officialLink: "#convocatoria-demo"
  },
  {
    id: "demo-opp-05",
    isDemo: true,
    featured: false,
    title: "Semillero de Escritura Creativa y Cuentacuentos de la Selva",
    shortDescription: "Escribe, inspira y comparte relatos amazónicos con mentoría literaria juvenil.",
    description: "Espacio demostrativo para potenciar la voz creativa de adolescentes y jóvenes mujeres mediante talleres de narrativa, crónica regional y narración oral.",
    category: "Mujeres que impulsan",
    programType: "Semillero Creativo",
    ageGroup: "12–14 años",
    location: "Loreto",
    modality: "Híbrida",
    deadline: "Ejemplo referencial (Demo)",
    institution: "Colectivo Narradoras del Amazonas (Ejemplo Demo)",
    illustrationKey: "writing",
    imageUrl: "/images/opp-writing.jpg",
    benefits: [
      "Talleres semanales de escritura creativa y oralidad (ejemplo)",
      "Publicación digital de antología juvenil (ejemplo)"
    ],
    requirements: [
      "Adolescentes de 12 a 14 años apasionadas por la lectura y escritura (ejemplo)",
      "Permiso de madre, padre o apoderado"
    ],
    documents: [
      "Relato libre de 1 página",
      "Ficha de registro firmada por apoderado"
    ],
    officialLink: "#convocatoria-demo"
  }
];
