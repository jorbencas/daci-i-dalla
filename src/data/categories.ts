import type { Category } from './types';

export const categories: Category[] = [
  {
    slug: 'naturaleza-meteorologia',
    name: { ca: 'Natura i meteorologia', es: 'Naturaleza y meteorología' },
    icon: 'cloud-sun',
    description: {
      ca: 'Refranes sobre el temps, els elements i el paisatge valencià.',
      es: 'Refranes sobre el tiempo, los elementos y el paisaje valenciano.',
    },
  },
  {
    slug: 'agricultura',
    name: { ca: 'Agricultura i camp', es: 'Agricultura y campo' },
    icon: 'wheat',
    description: {
      ca: 'La saviesa de l\'horta, els bancals i les collites.',
      es: 'La sabiduría de la huerta, los bancales y las cosechas.',
    },
  },
  {
    slug: 'gastronomia',
    name: { ca: 'Gastronomia', es: 'Gastronomía' },
    icon: 'plate',
    description: {
      ca: 'Paraules al voltant de la taula, el pa, l\'oli i els plats de sempre.',
      es: 'Palabras en torno a la mesa, el pan, el aceite y los plats de siempre.',
    },
  },
  {
    slug: 'familia',
    name: { ca: 'Família i relacions', es: 'Familia y relaciones' },
    icon: 'home',
    description: {
      ca: 'Mares, pares, fills, germans i la convivència de cada dia.',
      es: 'Madres, padres, hijos, hermanos y la convivencia de cada día.',
    },
  },
  {
    slug: 'humor',
    name: { ca: 'Humor i ocurrències', es: 'Humor y ocurrencias' },
    icon: 'smile',
    description: {
      ca: 'Gentes d\'enginy, dites picants i rialles de poble.',
      es: 'Gentes de ingenio, dichos picantes y risas de pueblo.',
    },
  },
  {
    slug: 'sabiduria',
    name: { ca: 'Saviesa i consells', es: 'Sabiduría y consejos' },
    icon: 'bulb',
    description: {
      ca: 'El que els majors contaven per a viure millor.',
      es: 'Lo que los mayores contaban para vivir mejor.',
    },
  },
  {
    slug: 'sentimientos',
    name: { ca: 'Sentiments', es: 'Sentimientos' },
    icon: 'heart',
    description: {
      ca: 'Amor, esperança, paciència i el cor de les persones.',
      es: 'Amor, esperanza, paciencia y el corazón de las personas.',
    },
  },
  {
    slug: 'vida-cotidiana',
    name: { ca: 'Vida quotidiana', es: 'Vida cotidiana' },
    icon: 'clock',
    description: {
      ca: 'La casa, el veïnat i els costums de tots els dies.',
      es: 'La casa, la vecindad y las costumbres de todos los días.',
    },
  },
  {
    slug: 'animales',
    name: { ca: 'Animals', es: 'Animales' },
    icon: 'paw',
    description: {
      ca: 'Gossos, gats, ocells i altres veïns del poble.',
      es: 'Perros, gatos, pájaros y otros vecinos del pueblo.',
    },
  },
  {
    slug: 'tradiciones',
    name: { ca: 'Tradicions i costums', es: 'Tradiciones y costumbres' },
    icon: 'star',
    description: {
      ca: 'Festes, santos i costums que donen vida als pobles.',
      es: 'Fiestas, santos y costumbres que dan vida a los pueblos.',
    },
  },
  {
    slug: 'trabajo',
    name: { ca: 'Treball i oficis', es: 'Trabajo y oficios' },
    icon: 'tools',
    description: {
      ca: 'L\'ofici, l\'esforç i el pa de cada dia.',
      es: 'El oficio, el esfuerzo y el pan de cada día.',
    },
  },
  {
    slug: 'tiempo',
    name: { ca: 'Temps i calendari', es: 'Tiempo y calendario' },
    icon: 'calendar',
    description: {
      ca: 'Mesos, estacions i senyals del temps que passa.',
      es: 'Meses, estaciones y señales del tiempo que pasa.',
    },
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
