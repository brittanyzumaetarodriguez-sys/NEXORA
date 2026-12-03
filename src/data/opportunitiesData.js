// Catálogo oficial de oportunidades de NEXORA
// Todas las convocatorias corresponden a programas reales de instituciones del Perú y cooperación internacional.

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
    programType: "Programa de Intercambio",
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
    category: "Tecnología y ciencia",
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
    programType: "Beca de Intercambio",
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
    id: "real-onem-minedu",
    isDemo: false,
    featured: false,
    title: "Olimpiada Nacional Escolar de Matemática (ONEM)",
    shortDescription: "Competencia oficial del MINEDU para potenciar el pensamiento lógico y talento matemático en secundaria.",
    description: "Certamen anual organizado por el Ministerio de Educación del Perú en coordinación con la Sociedad Matemática Peruana. Se desarrolla en cuatro etapas (IE, UGEL, DRE Loreto y Etapa Nacional) en categorías Alfa (públicos) y Beta (privados).",
    category: "Concursos y experiencias",
    programType: "Concurso Escolar",
    ageGroup: "15–17 años",
    location: "Loreto",
    modality: "Presencial",
    deadline: "Calendario oficial MINEDU",
    institution: "Ministerio de Educación del Perú (MINEDU)",
    illustrationKey: "science",
    imageUrl: "",
    benefits: [
      "Clasificación regional representando a tu UGEL y a Loreto en la Etapa Nacional",
      "Proyección hacia selecciones nacionales de olimpiadas internacionales de matemática",
      "Reconocimiento oficial y diplomas emitidos por el MINEDU"
    ],
    requirements: [
      "Estar matriculado en 1° a 5° de secundaria (Nivel 1: 1°-2°, Nivel 2: 3°-4°, Nivel 3: 5°)",
      "Participar en categoría Alfa (colegios públicos) o Beta (colegios privados)",
      "Inscripción mediante la institución educativa y docente asesor"
    ],
    documents: [
      "Registro oficial en la plataforma de concursos educativos del MINEDU",
      "DNI vigente del estudiante participante"
    ],
    officialLink: "https://www.gob.pe/minedu"
  },
  {
    id: "real-senaju-voluntariado",
    isDemo: false,
    featured: false,
    title: "Programa de Voluntariado Juvenil — SENAJU",
    shortDescription: "Iniciativa nacional del MINEDU para jóvenes de 15 a 29 años que desean liderar acciones comunitarias.",
    description: "Programa impulsado por la Secretaría Nacional de la Juventud (SENAJU) para promover la participación ciudadana, acción ambiental, alfabetización digital y desarrollo comunitario de jóvenes residentes en todas las regiones del Perú.",
    category: "Mujeres que impulsan",
    programType: "Voluntariado Juvenil",
    ageGroup: "18–28 años",
    location: "Perú",
    modality: "Híbrida",
    deadline: "Convocatoria anual en juventud.gob.pe",
    institution: "Secretaría Nacional de la Juventud (SENAJU — MINEDU)",
    illustrationKey: "writing",
    imageUrl: "/images/opp-writing.jpg",
    benefits: [
      "Capacitación continua en liderazgo, ciudadanía y gestión de proyectos sociales",
      "Certificación oficial de horas de voluntariado emitida por SENAJU",
      "Conexión con redes regionales de juventudes y oportunidades Alianza del Pacífico"
    ],
    requirements: [
      "Tener entre 15 y 29 años cumplidos al momento de postular",
      "Residir en el Perú (o extranjero) con disponibilidad para las actividades",
      "Consentimiento informado de padre/madre o tutor si tiene entre 15 y 17 años"
    ],
    documents: [
      "Formulario virtual oficial en juventud.gob.pe",
      "Autorización firmada por apoderado (en caso de menores de 18 años)"
    ],
    officialLink: "https://juventud.gob.pe/"
  },
  {
    id: "real-beca-peru",
    isDemo: false,
    featured: false,
    title: "Beca Perú — PRONABEC (Sin límite de edad)",
    shortDescription: "Becas donadas por universidades e institutos privados del Perú para iniciar o continuar estudios superiores.",
    description: "Concurso promovido por PRONABEC en alianza con instituciones privadas de educación superior que donan vacantes becadas (cobertura total o parcial de matrícula y pensiones) sin límite de edad y con acompañamiento socioemocional.",
    category: "Becas y educación",
    programType: "Beca de Pregrado",
    ageGroup: "18–28 años",
    location: "Perú",
    modality: "Presencial",
    deadline: "Según momentos de postulación PRONABEC",
    institution: "PRONABEC & Instituciones Privadas Donantes",
    illustrationKey: "scholarship",
    imageUrl: "",
    benefits: [
      "Cobertura académica total o parcial según las bases de la institución donante",
      "Sin límite de edad para postular y con dos momentos de postulación por concurso",
      "Acompañamiento socioemocional permanente brindado por PRONABEC"
    ],
    requirements: [
      "Tener nacionalidad peruana y haber concluido la educación secundaria",
      "Contar con constancia de ingreso a una universidad o instituto privado elegible",
      "Cumplir los criterios académicos de las bases y no tener impedimentos con PRONABEC"
    ],
    documents: [
      "DNI vigente y certificado de estudios secundarios",
      "Constancia de ingreso emitida por la IES elegible",
      "Declaraciones juradas en el módulo de postulación de PRONABEC"
    ],
    officialLink: "https://www.pronabec.gob.pe/beca-peru/"
  }
];
