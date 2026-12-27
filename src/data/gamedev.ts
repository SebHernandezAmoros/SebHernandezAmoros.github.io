// Datos del portafolio de videojuegos. Para añadir una entrada: agrega un objeto a `entries`.
// Campos opcionales (video, screenshots, technical, learnings, links.*) solo se muestran si existen.
// Las categorías sin entradas no se muestran.
import type { ImageMetadata } from 'astro';
import type { Lang } from './site';
import cabinCover from '../assets/games/cabin-cover.png';
import cabin1 from '../assets/games/cabin-1.png';
import cabin2 from '../assets/games/cabin-2.png';
import meatCover from '../assets/games/meat-cover.png';
import meat1 from '../assets/games/meat-1.png';
import meat2 from '../assets/games/meat-2.png';
import comandosCover from '../assets/games/comandos-cover.png';
import comandos1 from '../assets/games/comandos-1.png';
import sfxr from '../assets/projects/mimidi-sfxr.png';
import ataripunk from '../assets/projects/mimidi-ataripunk.png';

type L<T = string> = Record<Lang, T>;

export type Category = 'game' | 'prototype' | 'interactive' | 'experiment' | 'tool' | 'tabletop';
export type Status = 'published' | 'in-development' | 'prototype' | 'archived';

export interface Shot { src: ImageMetadata; alt: L }
export interface Entry {
  id: string;
  category: Category;
  status: Status;
  title: string;
  year: string;
  tagline: L;
  description: L;
  genre: L;
  engine: string;
  platforms: string[];
  role: L;
  tags: string[];
  cover?: ImageMetadata;
  screenshots?: Shot[];
  video?: string;               // URL de tráiler/gameplay (enlace; no se incrusta)
  technical?: L<string[]>;      // mecánicas o soluciones técnicas
  learnings?: L<string[]>;
  links: { play?: string; download?: string; repo?: string; page?: string };
}

export const categoryOrder: Category[] = ['game', 'prototype', 'interactive', 'experiment', 'tool', 'tabletop'];
export const categoryLabel: Record<Category, L> = {
  game: { es: 'Videojuegos', en: 'Video games' },
  prototype: { es: 'Prototipos', en: 'Prototypes' },
  interactive: { es: 'Experiencias interactivas', en: 'Interactive experiences' },
  experiment: { es: 'Experimentos técnicos', en: 'Technical experiments' },
  tool: { es: 'Herramientas y addons', en: 'Tools and add-ons' },
  tabletop: { es: 'Proyectos creativos · Juegos de rol de mesa', en: 'Creative projects · Tabletop RPGs' },
};
export const statusLabel: Record<Status, L> = {
  published: { es: 'Publicado', en: 'Released' },
  'in-development': { es: 'En desarrollo', en: 'In development' },
  prototype: { es: 'Prototipo', en: 'Prototype' },
  archived: { es: 'Archivado', en: 'Archived' },
};

const itch = 'https://ollcaih.itch.io/';

export const entries: Entry[] = [
  {
    id: 'the-cabin-case',
    category: 'game', status: 'published', title: 'The Cabin Case', year: '2024',
    tagline: { es: 'Walking simulator 2D con atmósfera inquietante.', en: '2D walking simulator with an unsettling atmosphere.' },
    description: {
      es: 'La desaparición de una joven lleva a un detective a un mundo subterráneo de dioses extraños. Exploración de escenarios cerrados, pistas encadenadas y pequeños rompecabezas, con foco en ambientación y ritmo.',
      en: 'The disappearance of a young girl leads a detective to a subway world of strange gods. Exploration of enclosed scenes, chained clues and small puzzles, focused on atmosphere and pacing.',
    },
    genre: { es: 'Walking simulator 2D · Aventura', en: '2D walking simulator · Adventure' },
    engine: 'Godot', platforms: ['Windows'],
    role: { es: 'Diseño de juego · Programación · Arte 2D', en: 'Game design · Programming · 2D art' },
    tags: ['Godot', 'GDScript', 'Pixel art', '1-bit', 'Horror'],
    cover: cabinCover,
    screenshots: [
      { src: cabin1, alt: { es: 'Captura de The Cabin Case', en: 'The Cabin Case screenshot' } },
      { src: cabin2, alt: { es: 'Segunda captura de The Cabin Case', en: 'Second The Cabin Case screenshot' } },
    ],
    links: { play: itch + 'the-cabin-case', download: itch + 'the-cabin-case' },
  },
  {
    id: 'meat-eclipse',
    category: 'game', status: 'published', title: 'Meat Eclipse', year: '2024',
    tagline: { es: 'Classicvania de acción 2D.', en: '2D action Classicvania.' },
    description: {
      es: 'Relato de un soldado en medio del caos de la batalla. Centrado en el «game feel»: respuesta del control, retroalimentación visual y sonora, y curvas de dificultad breves.',
      en: 'The story of a soldier amid the chaos of battle. Focused on game feel: control response, visual and audio feedback, and short difficulty curves.',
    },
    genre: { es: 'Classicvania · Acción 2D', en: 'Classicvania · 2D action' },
    engine: 'Godot', platforms: ['HTML5 (navegador)', 'Windows'],
    role: { es: 'Diseño de juego · Programación · Arte 2D', en: 'Game design · Programming · 2D art' },
    tags: ['Godot', 'GDScript', 'Pixel art', 'Metroidvania'],
    cover: meatCover,
    screenshots: [
      { src: meat1, alt: { es: 'Captura de Meat Eclipse', en: 'Meat Eclipse screenshot' } },
      { src: meat2, alt: { es: 'Segunda captura de Meat Eclipse', en: 'Second Meat Eclipse screenshot' } },
    ],
    links: { play: itch + 'meateclipse', download: itch + 'meateclipse' },
  },
  {
    id: 'mimidi-sound-plugins',
    category: 'tool', status: 'in-development', title: 'MiMIDI · SFXR y AtariPunk', year: '2026',
    tagline: { es: 'Plugins de audio 8-bit para MiMIDI, útiles para efectos de juegos.', en: '8-bit audio plugins for MiMIDI, handy for game sound effects.' },
    description: {
      es: 'Plugins .mimod del laboratorio musical MiMIDI: un generador procedural de efectos de sonido 8-bit con presets, mutación y exportación WAV, y un sintetizador de ondas cuadradas estilo chip.',
      en: 'Plugins (.mimod) for the MiMIDI music lab: a procedural 8-bit sound-effect generator with presets, mutation and WAV export, and a chip-style square-wave synthesizer.',
    },
    genre: { es: 'Herramienta de audio', en: 'Audio tool' },
    engine: 'React · TypeScript · Web Audio', platforms: ['Web'],
    role: { es: 'Desarrollo', en: 'Development' },
    tags: ['TypeScript', 'Web Audio', 'SFXR', 'Plugins'],
    cover: sfxr,
    screenshots: [
      { src: sfxr, alt: { es: 'Generador SFXR dentro de MiMIDI', en: 'SFXR generator inside MiMIDI' } },
      { src: ataripunk, alt: { es: 'Sintetizador AtariPunk dentro de MiMIDI', en: 'AtariPunk synth inside MiMIDI' } },
    ],
    links: { play: 'https://sebhernandezamoros.github.io/MiMIDI/', repo: 'https://github.com/SebHernandezAmoros/MiMIDI' },
  },
  {
    id: 'comandos-anomalos',
    category: 'tabletop', status: 'in-development', title: 'Comandos Anómalos', year: '2023',
    tagline: { es: 'Juego de rol de mesa en una Segunda Guerra Mundial extraña.', en: 'Tabletop RPG set in a weird World War II.' },
    description: {
      es: 'Sistema ligero orientado a misión: resolución rápida, gestión de riesgo y herramientas para dirigir operativos. Incluye módulos que enriquecen la narrativa, como facciones y generadores.',
      en: 'A rules-light, mission-oriented system: fast resolution, risk management and tools to run operations. Includes modules that enrich the narrative, such as factions and generators.',
    },
    genre: { es: 'Juego de rol de mesa · Micro-RPG', en: 'Tabletop RPG · Micro-RPG' },
    engine: 'Krita (arte)', platforms: [],
    role: { es: 'Autoría · Sistema · Ambientación', en: 'Author · System · Setting' },
    tags: ['Rules-lite', 'Micro-RPG', 'Krita'],
    cover: comandosCover,
    screenshots: [{ src: comandos1, alt: { es: 'Página de Comandos Anómalos', en: 'Comandos Anómalos page' } }],
    links: { page: itch + 'comandos-anomalos' },
  },
];

export const skills = [
  { group: { es: 'Competencias creativas', en: 'Creative skills' } as L, items: [
    { es: 'Desarrollo de videojuegos con Godot', en: 'Game development with Godot' } as L,
    { es: 'Diseño de juego y mecánicas', en: 'Game and mechanics design' } as L,
    { es: 'Worldbuilding y creación de lore', en: 'Worldbuilding and lore creation' } as L,
    { es: 'Diseño narrativo', en: 'Narrative design' } as L,
    { es: 'Diseño de experiencias interactivas', en: 'Interactive experience design' } as L,
    { es: 'Desarrollo de herramientas creativas', en: 'Creative tools development' } as L,
  ] },
  { group: { es: 'Producción y diseño', en: 'Design and production' } as L, items: [{ es: 'Diseño de juego', en: 'Game design' } as L, { es: 'Diseño de niveles', en: 'Level design' } as L, { es: 'Escritura narrativa', en: 'Narrative writing' } as L, { es: 'Creación de mundos', en: 'World building' } as L] },
  { group: { es: 'Arte', en: 'Art' } as L, items: ['Pixel art', 'Krita', 'Photoshop'] },
  { group: { es: 'Tecnología y motores', en: 'Tech and engines' } as L, items: ['Godot (2D)', 'GDScript', 'TypeScript', 'Web Audio', { es: 'Exportación PC/Web', en: 'PC/Web export' } as L] },
];

export const gdContact = {
  email: 'sebastianalbertoamoros@gmail.com',
  itch: 'https://ollcaih.itch.io/',
  github: 'https://github.com/SebHernandezAmoros',
};

export const gdUi = {
  es: {
    title: 'Sebastián Hernández Amorós | Desarrollo de videojuegos',
    description: 'Portafolio de desarrollo de videojuegos: The Cabin Case, Meat Eclipse, herramientas y prototipos hechos con Godot y pixel art.',
    skip: 'Saltar al contenido', back: 'Volver al portafolio principal', backShort: '← Portafolio principal',
    nav: { about: 'Presentación', work: 'Trabajos', skills: 'Tecnologías', contact: 'Contacto' },
    navLabel: 'Navegación del portafolio de videojuegos',
    langLabel: 'Idioma',
    kicker: 'Game dev · desarrollador independiente',
    h1: 'Sebastián Hernández Amorós',
    lead: 'Soy desarrollador independiente de videojuegos e ingeniero de software. Mi trabajo combina programación, construcción de mundos, diseño narrativo y experimentación interactiva. Me interesa crear experiencias de usuario únicas, explorar nuevas mecánicas y desarrollar herramientas que faciliten la creación de videojuegos.',
    ctaWork: 'Ver trabajos', ctaContact: 'Contacto',
    avatarAlt: 'Avatar pixel art de Sebastián.',
    sections: { work: 'Trabajos', skills: 'Tecnologías y motores', contact: 'Contacto profesional' },
    labels: { genre: 'Género', year: 'Año', engine: 'Motor', platforms: 'Plataformas', role: 'Mi participación', status: 'Estado', technical: 'Soluciones técnicas', learnings: 'Aprendizajes', shots: 'Capturas', video: 'Ver video', play: 'Jugar / descargar', repo: 'Código', page: 'Ver página' },
    contactLead: 'Disponible para conversar sobre oportunidades en estudios de videojuegos, experiencias interactivas y proyectos creativos.',
    email: 'Correo', footer: 'Portafolio de videojuegos · Cajamarca, Perú',
  },
  en: {
    title: 'Sebastián Hernández Amorós | Game Development',
    description: 'Game development portfolio: The Cabin Case, Meat Eclipse, tools and prototypes made with Godot and pixel art.',
    skip: 'Skip to content', back: 'Back to main portfolio', backShort: '← Main portfolio',
    nav: { about: 'About', work: 'Work', skills: 'Tech', contact: 'Contact' },
    navLabel: 'Game development portfolio navigation',
    langLabel: 'Language',
    kicker: 'Game dev · independent developer',
    h1: 'Sebastián Hernández Amorós',
    lead: 'I am an independent game developer and software engineer. My work combines programming, world building, narrative design and interactive experimentation. I am interested in creating unique user experiences, exploring new mechanics and building tools that make game creation easier.',
    ctaWork: 'View work', ctaContact: 'Contact',
    avatarAlt: "Pixel art avatar of Sebastián.",
    sections: { work: 'Work', skills: 'Tech and engines', contact: 'Professional contact' },
    labels: { genre: 'Genre', year: 'Year', engine: 'Engine', platforms: 'Platforms', role: 'My role', status: 'Status', technical: 'Technical solutions', learnings: 'Lessons learned', shots: 'Screenshots', video: 'Watch video', play: 'Play / download', repo: 'Code', page: 'View page' },
    contactLead: 'Open to talk about opportunities at game studios, interactive experiences and creative projects.',
    email: 'Email', footer: 'Game development portfolio · Cajamarca, Peru',
  },
};
