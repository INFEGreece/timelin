export interface EurovisionYear {
  id: string;
  year: number;
  hostCity: string;
  hostCountry: string;
  winner: string;
  winnerArtist: string;
  summary: string;
}

export interface Eurostar {
  id: string;
  name: string;
  country: string;
  yearsActive: string[];
  bestResult: string;
  bio: string;
}

export interface Entry {
  id: string;
  title: string;
  artist: string;
  year: number;
  country: string;
  place: number;
  points: number;
}

export const YEARS: EurovisionYear[] = [
  {
    id: '1956',
    year: 1956,
    hostCity: 'Lugano',
    hostCountry: 'Switzerland',
    winner: 'Refrain',
    winnerArtist: 'Lys Assia',
    summary: 'The very first Eurovision Song Contest, held in Lugano, Switzerland. Seven countries participated, each performing two songs.'
  },
  {
    id: '1974',
    year: 1974,
    hostCity: 'Brighton',
    hostCountry: 'United Kingdom',
    winner: 'Waterloo',
    winnerArtist: 'ABBA',
    summary: 'A legendary year where ABBA took the trophy for Sweden, launching them into global superstardom.'
  },
  {
    id: '2012',
    year: 2012,
    hostCity: 'Baku',
    hostCountry: 'Azerbaijan',
    winner: 'Euphoria',
    winnerArtist: 'Loreen',
    summary: 'One of the most iconic winning songs of the modern era, Loreen took the crown with a landslide victory.'
  },
  {
    id: '2023',
    year: 2023,
    hostCity: 'Liverpool',
    hostCountry: 'United Kingdom',
    winner: 'Tattoo',
    winnerArtist: 'Loreen',
    summary: 'Liverpool hosted on behalf of Ukraine. Loreen made history by becoming the first woman to win twice.'
  }
];

export const ARTISTS: Eurostar[] = [
  {
    id: 'abba',
    name: 'ABBA',
    country: 'Sweden',
    yearsActive: ['1974'],
    bestResult: 'Winner (1974)',
    bio: 'The most successful group to emerge from Eurovision, ABBA went on to sell over 380 million albums and singles.'
  },
  {
    id: 'loreen',
    name: 'Loreen',
    country: 'Sweden',
    yearsActive: ['2012', '2023'],
    bestResult: 'Winner (2012, 2023)',
    bio: 'Swedish pop singer and producer who is the first woman to win the Eurovision Song Contest twice.'
  },
  {
    id: 'johnny-logan',
    name: 'Johnny Logan',
    country: 'Ireland',
    yearsActive: ['1980', '1987'],
    bestResult: 'Winner (1980, 1987)',
    bio: 'Known as "Mr. Eurovision", he won twice as an artist and once as a songwriter.'
  }
];

export const ENTRIES: Entry[] = [
  { id: '1', title: 'Waterloo', artist: 'ABBA', year: 1974, country: 'Sweden', place: 1, points: 24 },
  { id: '2', title: 'Euphoria', artist: 'Loreen', year: 2012, country: 'Sweden', place: 1, points: 372 },
  { id: '3', title: 'Tattoo', artist: 'Loreen', year: 2023, country: 'Sweden', place: 1, points: 583 },
  { id: '4', title: 'Fairytale', artist: 'Alexander Rybak', year: 2009, country: 'Norway', place: 1, points: 387 }
];
