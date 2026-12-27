// Contenido centralizado del portafolio principal. Edita aquí; ambas lenguas viven juntas.
import mimidiPiano from '../assets/projects/mimidi-piano.png';
import mimidiEdit from '../assets/projects/mimidi-edit.png';
import mimidiPlugins from '../assets/projects/mimidi-plugins.png';
import noutyWorkspace from '../assets/projects/nouty-workspace.png';
import noutyDark from '../assets/projects/nouty-home-dark.png';

export type Lang = 'es' | 'en';
export const langs: Lang[] = ['es', 'en'];
export const SITE = 'https://sebhernandezamoros.github.io';

export const contact = {
  github: 'https://github.com/SebHernandezAmoros',
  linkedin: 'https://www.linkedin.com/in/sebastian-amoros/',
  email: 'sebastianalbertoamoros@gmail.com',
  location: 'Cajamarca, Perú',
};

/** CV público: solo se muestra el botón si existe public/cv/<archivo> (ver src/lib/cv.ts). */
export const cvFile = 'cv-sebastian-hernandez-amoros-2027.pdf';

type L<T = string> = Record<Lang, T>;

export const projects = [
  {
    id: 'mimidi',
    name: 'MiMIDI',
    stack: ['React', 'TypeScript', 'Vite', 'Web Audio'],
    status: { es: 'En desarrollo', en: 'In development' } as L,
    summary: {
      es: 'Laboratorio musical web con síntesis matemática, edición mediante líneas de tiempo y arquitectura extensible mediante plugins.',
      en: 'Browser-based music lab with mathematical synthesis, timeline editing and an extensible plugin architecture.',
    } as L,
    features: {
      es: ['Piano y grabación de tomas con instrumentos por pista', 'Edición en línea de tiempo con deshacer/rehacer', 'Plugins .mimod (sintetizador chip y generador SFXR)', 'Interfaz bilingüe ES/EN'],
      en: ['Piano and take recording with per-track instruments', 'Timeline editing with undo/redo', '.mimod plugins (chip synth and SFXR generator)', 'Bilingual ES/EN interface'],
    } as L<string[]>,
    images: [
      { src: mimidiPiano, alt: { es: 'MiMIDI: teclado de piano y barra de grabación', en: 'MiMIDI: piano keyboard and recording bar' } as L },
      { src: mimidiEdit, alt: { es: 'MiMIDI: edición en línea de tiempo', en: 'MiMIDI: timeline editing' } as L },
      { src: mimidiPlugins, alt: { es: 'MiMIDI: gestor de plugins', en: 'MiMIDI: plugin manager' } as L },
    ],
    repo: 'https://github.com/SebHernandezAmoros/MiMIDI',
    demo: 'https://sebhernandezamoros.github.io/MiMIDI/',
  },
  {
    id: 'noutynotes',
    name: 'NoutyNotes',
    stack: ['TypeScript', 'Expo', 'Local-first'],
    status: { es: 'En desarrollo inicial (prototipo navegable)', en: 'Early development (browsable prototype)' } as L,
    summary: {
      es: 'Espacio de trabajo visual local-first para organizar notas, documentos, imágenes y relaciones, con un núcleo compartido entre web y Android.',
      en: 'Local-first visual workspace to organize notes, documents, images and their relations, with one core shared between web and Android.',
    } as L,
    features: {
      es: ['Lienzo con tarjetas, conexiones y etiquetas', 'Proyectos en archivos locales portables', 'Papelera, archivo y recuperación de borradores', 'Un mismo núcleo TypeScript para web y Android'],
      en: ['Canvas with cards, connections and tags', 'Projects stored as portable local files', 'Trash, archive and draft recovery', 'One TypeScript core for web and Android'],
    } as L<string[]>,
    images: [
      { src: noutyWorkspace, alt: { es: 'NoutyNotes: espacio del proyecto con tarjetas en el lienzo, barra de herramientas y pestañas de tableros', en: 'NoutyNotes: project workspace with cards on the canvas, toolbar and board tabs' } as L },
      { src: noutyDark, alt: { es: 'NoutyNotes: pantalla de inicio en tema oscuro', en: 'NoutyNotes: home screen, dark theme' } as L },
    ],
    repo: 'https://github.com/SebHernandezAmoros/NoutyNotes',
    demo: 'https://sebhernandezamoros.github.io/NoutyNotes/',
  },
];

export const experience = [
  {
    period: { es: 'Febrero – diciembre de 2026', en: 'February – December 2026' } as L,
    year: '2026',
    org: 'DIRESA Cajamarca – OITE',
    role: { es: 'Desarrollador de software Full Stack', en: 'Full Stack Software Developer' } as L,
    intro: {
      es: 'Proyecto OneVision, sistema de historias clínicas electrónicas para el primer y segundo nivel de atención.',
      en: 'OneVision project: electronic health records system for primary and secondary care.',
    } as L,
    bullets: {
      es: ['Desarrollo e integración del módulo de firma electrónica.', 'Desarrollo del módulo de antecedentes clínicos.', 'Optimización del rendimiento del sistema de atención.', 'Desarrollo integral de los módulos de Gestante y Planificación Familiar.', 'Implementación de reglas de negocio, validaciones, integración y pruebas automatizadas.'],
      en: ['Development and integration of the electronic signature module.', 'Development of the clinical history module.', 'Performance optimization of the care system.', 'End-to-end development of the Pregnancy and Family Planning modules.', 'Implementation of business rules, validations, integration and automated tests.'],
    } as L<string[]>,
    featured: true,
  },
  {
    period: { es: 'Abril – octubre de 2025', en: 'April – October 2025' } as L,
    year: '2025',
    org: 'DIRESA Cajamarca – OITE',
    role: { es: 'Analista de datos y desarrollador de sistemas', en: 'Data analyst and systems developer' } as L,
    bullets: {
      es: ['Desarrollo de scripts SQL para extraer y consolidar registros regionales de salud mental.', 'Exportación y análisis de información mediante Excel.', 'Elaboración de reportes y gráficos dinámicos.', 'Reestructuración del Observatorio de Salud Mental.'],
      en: ['SQL scripts to extract and consolidate regional mental-health records.', 'Data export and analysis with Excel.', 'Reports and dynamic charts.', 'Restructuring of the Mental Health Observatory.'],
    } as L<string[]>,
    featured: true,
  },
  {
    period: { es: 'Junio de 2023 – enero de 2024', en: 'June 2023 – January 2024' } as L,
    year: '2023',
    org: 'Financiera Credinka',
    role: { es: 'Gestor de operaciones y atención al cliente', en: 'Operations and customer service officer' } as L,
  },
  {
    period: { es: 'Octubre de 2022 – mayo de 2023', en: 'October 2022 – May 2023' } as L,
    year: '2022',
    org: 'CONIT',
    role: { es: 'Asistente del área de sistemas', en: 'Systems department assistant' } as L,
    intro: { es: 'Participación en el desarrollo de una plataforma educativa virtual.', en: 'Took part in developing a virtual education platform.' } as L,
  },
  {
    period: { es: 'Abril – julio de 2022', en: 'April – July 2022' } as L,
    year: '2022',
    org: 'Peña Dorada Ingenieros',
    role: { es: 'Prácticas de desarrollo y mantenimiento web', en: 'Web development and maintenance internship' } as L,
  },
];

export const skills = [
  { group: { es: 'Backend', en: 'Backend' } as L, items: ['PHP', 'Laravel', 'Livewire'] },
  { group: { es: 'Frontend', en: 'Frontend' } as L, items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { group: { es: 'Desarrollo móvil', en: 'Mobile' } as L, items: ['React Native', 'Expo', 'Capacitor'] },
  { group: { es: 'Bases de datos', en: 'Databases' } as L, items: ['PostgreSQL', 'SQL Server', 'MySQL', 'SQL'] },
  { group: { es: 'Análisis de datos', en: 'Data analysis' } as L, items: [{ es: 'Excel avanzado', en: 'Advanced Excel' } as L, { es: 'Fundamentos de Power BI', en: 'Power BI fundamentals' } as L] },
  { group: { es: 'Calidad', en: 'Quality' } as L, items: ['Git', 'GitHub', 'Playwright', { es: 'Pruebas automatizadas', en: 'Automated testing' } as L] },
  { group: { es: 'Gestión técnica', en: 'Technical management' } as L, items: ['Scrum', { es: 'Documentación', en: 'Documentation' } as L, { es: 'Reglas de negocio', en: 'Business rules' } as L, { es: 'Optimización de aplicaciones', en: 'Application optimization' } as L] },
];

export const education = {
  school: 'Universidad Privada del Norte',
  degree: { es: 'Título profesional en Ingeniería de Sistemas Computacionales', en: 'Professional degree in Computer Systems Engineering' } as L,
  years: '2018–2023',
  note: { es: 'Colegiatura prevista para 2027.', en: 'Professional registration planned for 2027.' } as L,
  courses: {
    es: ['Curso Básico de SQL Server e Introducción a Power BI', 'Curso Completo de Bases de Datos: SQL y MySQL', 'Laravel 9 con PHP 8 y MVC'],
    en: ['SQL Server Basics and Introduction to Power BI', 'Complete Database Course: SQL and MySQL', 'Laravel 9 with PHP 8 and MVC'],
  } as L<string[]>,
  interests: {
    es: ['Arquitectura de software', 'Gestión de proyectos', 'Metodologías ágiles', 'Desarrollo web avanzado'],
    en: ['Software architecture', 'Project management', 'Agile methodologies', 'Advanced web development'],
  } as L<string[]>,
};

export const ui = {
  es: {
    htmlLang: 'es',
    title: 'Sebastián Hernández Amorós | Ingeniero de software',
    description: 'Ingeniero de Sistemas Computacionales titulado. Desarrollo Full Stack y análisis de datos. Proyectos, experiencia y contacto.',
    skip: 'Saltar al contenido',
    nav: { home: 'Inicio', projects: 'Proyectos', experience: 'Experiencia', skills: 'Competencias', education: 'Formación', contact: 'Contacto' },
    navLabel: 'Navegación principal',
    langLabel: 'Idioma',
    role: 'Ingeniero de software',
    degree: 'Ingeniero de Sistemas Computacionales titulado.',
    subtitle: 'Desarrollo Full Stack y análisis de datos',
    intro: 'Desarrollo sistemas web e institucionales, desde reglas de negocio y bases de datos hasta interfaces y pruebas automatizadas, y construyo productos propios con React y TypeScript.',
    ctaProjects: 'Ver proyectos',
    ctaCv: 'Descargar CV',
    avatarAlt: 'Avatar pixel art de Sebastián: perfil con cabello rizado, audífonos y visor.',
    sections: { projects: 'Proyectos destacados', experience: 'Experiencia profesional', skills: 'Competencias técnicas', education: 'Formación', contact: 'Contacto' },
    project: { status: 'Estado', features: 'Características', code: 'Ver código', demo: 'Ver demo', shots: 'Capturas reales' },
    eduCourses: 'Cursos completados', eduInterests: 'Áreas de interés y aprendizaje',
    eduInterestsNote: 'Son áreas en las que sigo aprendiendo, no certificaciones obtenidas.',
    contactIntro: '¿Tienes un proyecto o una oportunidad? Escríbeme.',
    location: 'Ubicación',
    email: 'Correo',
    earlier: 'Puestos anteriores',
    footer: 'Hecho con Astro. Pixel art propio.',
    back: 'Volver arriba',
  },
  en: {
    htmlLang: 'en',
    title: 'Sebastián Hernández Amorós | Software Engineer',
    description: 'Computer Systems Engineer. Full Stack development and data analysis. Projects, experience and contact.',
    skip: 'Skip to content',
    nav: { home: 'Home', projects: 'Projects', experience: 'Experience', skills: 'Skills', education: 'Education', contact: 'Contact' },
    navLabel: 'Main navigation',
    langLabel: 'Language',
    role: 'Software engineer',
    degree: 'Computer Systems Engineering graduate.',
    subtitle: 'Full Stack development and data analysis',
    intro: 'I build web and institutional systems, from business rules and databases to interfaces and automated tests, and I create my own products with React and TypeScript.',
    ctaProjects: 'View projects',
    ctaCv: 'Download CV',
    avatarAlt: 'Pixel art avatar of Sebastián: profile with curly hair, headphones and a visor.',
    sections: { projects: 'Featured projects', experience: 'Professional experience', skills: 'Technical skills', education: 'Education', contact: 'Contact' },
    project: { status: 'Status', features: 'Features', code: 'View code', demo: 'View demo', shots: 'Real screenshots' },
    eduCourses: 'Completed courses', eduInterests: 'Areas of interest and learning',
    eduInterestsNote: 'These are areas I keep learning, not earned certifications.',
    contactIntro: 'Have a project or an opportunity? Get in touch.',
    location: 'Location',
    email: 'Email',
    earlier: 'Earlier roles',
    footer: 'Built with Astro. Original pixel art.',
    back: 'Back to top',
  },
};
