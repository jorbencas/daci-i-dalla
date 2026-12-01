export interface Category {
  slug: string;
  name: { ca: string; es: string };
  icon: string;
  description: { ca: string; es: string };
}

export interface Comarca {
  slug: string;
  name: string;
  province: 'castello' | 'valencia' | 'alacant';
  description: { ca: string; es: string };
  scene: 'mountain' | 'orchard' | 'coast' | 'town' | 'plain';
}

export interface Municipio {
  slug: string;
  name: string;
  traditional?: string;
  province: 'castello' | 'valencia' | 'alacant';
  comarca: string;
  lat: number;
  lng: number;
  description: { ca: string; es: string };
}

export interface Refran {
  slug: string;
  text: string;
  translation: string;
  meaning: { ca: string; es: string };
  example?: { ca: string; es: string };
  cultural?: { ca: string; es: string };
  category: string;
  municipis: string[];
  source: string;
  collected: string;
  featured?: boolean;
}

export type Lang = 'ca' | 'es';

export interface T {
  [key: string]: { ca: string; es: string };
}
