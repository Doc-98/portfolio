import { getCollection } from 'astro:content';

export type Lang = 'en' | 'it';

export const ui = {
  en: {
    role: 'Full-stack developer with a focus on frontend',
    intro:
      'I work poolside at a sports club. I built ClockWork to manage my own shifts, then designed Corsia, a management system for the whole place.',
    home: 'Home',
    projects: 'Projects',
    about: 'About',
    how: 'How I work',
    howText:
      'I build with AI coding agents, and I am open about it. I decide what to build and how it should behave. Specialised agents write and cross-review the code, and black-box tests are written from the brief without looking at the implementation.',
    demo: 'Open the app',
    code: 'Source code',
    contact: 'Contact',
    aboutText: [
      'I like finding problems in the places I work and building tools that solve them.',
      'I work as pool staff at a sports club. Before that I spent several years selling at conventions such as Lucca Comics, Romics and Napoli Comicon, working with the public and keeping stock organised.',
      'I am studying for a bachelor’s degree at Politecnico di Milano (in progress).',
    ],
    skip: 'Skip to content',
  },
  it: {
    role: 'Sviluppatore full-stack, con un debole per il frontend',
    intro:
      'Lavoro a bordo vasca in una società sportiva. Ho creato ClockWork per gestire i miei turni, poi ho progettato Corsia, un gestionale per tutta la struttura.',
    home: 'Home',
    projects: 'Progetti',
    about: 'Chi sono',
    how: 'Come lavoro',
    howText:
      'Sviluppo con agenti AI e lo dico apertamente. Decido io cosa costruire e come deve comportarsi. Agenti specializzati scrivono il codice e lo revisionano a vicenda, e i test black-box nascono dal brief, senza guardare l’implementazione.',
    demo: 'Apri l’app',
    code: 'Codice sorgente',
    contact: 'Contatti',
    aboutText: [
      'Mi piace trovare i problemi nei posti in cui lavoro e costruire strumenti che li risolvano.',
      'Faccio parte dello staff piscina di una società sportiva. Prima ho lavorato per alcuni anni come addetto alle vendite in fiere come Lucca Comics, Romics e Napoli Comicon, a contatto con il pubblico e tenendo in ordine il magazzino.',
      'Studio per la laurea triennale al Politecnico di Milano (in corso).',
    ],
    skip: 'Vai al contenuto',
  },
} as const;

/** Adds the /it prefix when needed. `path` always starts with "/". */
export const href = (lang: Lang, path: string) => (lang === 'it' ? `/it${path}` : path);

export const slugOf = (id: string) => id.split('/')[1];

export async function getProjects(lang: Lang) {
  const all = await getCollection('projects', ({ id }) => id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}
