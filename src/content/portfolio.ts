import type { ImageKey } from '../generated/images';

/**
 * Portefólio — ativos e operações.
 *
 * Para acrescentar um novo negócio ou investimento, basta adicionar um
 * objeto a este array (e, se existir fotografia, uma entrada em
 * scripts/build-images.mjs). O layout adapta-se automaticamente.
 *
 * Nota: a redação é deliberadamente neutra quanto à forma jurídica da relação
 * entre a Investel e cada ativo (detida, participada, gerida). Ajustar apenas
 * depois de confirmada a estrutura societária.
 */
export interface PortfolioItem {
  id: string;
  name: string;
  sector: { pt: string; en: string };
  location: string;
  description: { pt: string; en: string };
  /** Fotografia genuína do ativo; null mostra um painel tipográfico. */
  image: ImageKey | null;
  imageAlt?: { pt: string; en: string };
  /** Logótipo nas cores originais (public/logos/, gerado por npm run logos). */
  logo?: { file: string; width: number; height: number; svg?: boolean };
  /** Registo turístico obrigatório na divulgação de alojamento (RNET). */
  registration?: { pt: string; en: string };
  /** Website oficial do ativo. */
  url: string | null;
}

export const portfolio: PortfolioItem[] = [
  {
    id: 'hotel-rainha-d-amelia',
    logo: { file: 'hotel-rainha-d-amelia', width: 1059, height: 270 },
    name: 'Hotel Rainha D. Amélia',
    sector: { pt: 'Hotelaria', en: 'Hospitality' },
    location: 'Castelo Branco',
    description: {
      pt: 'Hotel de quatro estrelas no centro de Castelo Branco, com 64 quartos — entre eles a Suite Cargaleiro —, restaurante e salas para reuniões e eventos. Em funcionamento desde 1992.',
      en: 'A four-star hotel in the centre of Castelo Branco, with 64 rooms — including the Cargaleiro Suite — a restaurant and meeting and event facilities. Open since 1992.',
    },
    registration: { pt: 'Hotel ★★★★ · RNET n.º 18', en: '4-star hotel · RNET no. 18' },
    image: 'hotel',
    imageAlt: {
      pt: 'Suite Cargaleiro do Hotel Rainha D. Amélia, Arts & Leisure, com painel do artista sobre a cabeceira',
      en: 'The Cargaleiro Suite at Hotel Rainha D. Amélia, Arts & Leisure, with the artist’s panel above the bed',
    },
    url: 'https://www.hotelrainhadamelia.pt',
  },
  {
    id: 'herdade-do-regato',
    logo: { file: 'herdade-do-regato', width: 1132, height: 1186, svg: true },
    name: 'Herdade do Regato',
    sector: { pt: 'Eventos · Património rural', en: 'Events · Rural estate' },
    location: 'Póvoa de Rio de Moinhos, Castelo Branco',
    description: {
      pt: 'Quinta murada em granito, com olival centenário, a poucos minutos de Castelo Branco. Acolhe eventos, casamentos e encontros empresariais.',
      en: 'A granite-walled estate with century-old olive groves, a few minutes from Castelo Branco. Home to events, weddings and corporate gatherings.',
    },
    image: 'herdade',
    imageAlt: {
      pt: 'Entrada da Herdade do Regato ao anoitecer, com sobreiro iluminado',
      en: 'Entrance to Herdade do Regato at dusk, with an illuminated cork oak',
    },
    url: 'https://www.herdadedoregato.com',
  },
  {
    id: 'restaurante-o-lagar',
    logo: { file: 'restaurante-o-lagar', width: 552, height: 650, svg: true },
    name: 'Restaurante O Lagar',
    sector: { pt: 'Restauração', en: 'Restaurant' },
    location: 'Herdade do Regato',
    description: {
      pt: 'Antigo lagar de azeite recuperado e convertido em restaurante, dedicado à cozinha regional da Beira Baixa.',
      en: 'A restored olive mill converted into a restaurant, dedicated to the regional cuisine of Beira Baixa.',
    },
    image: 'lagar',
    imageAlt: {
      pt: 'Interior do Restaurante O Lagar, com paredes de granito e fotografias antigas',
      en: 'Interior of Restaurante O Lagar, with granite walls and archive photographs',
    },
    url: 'https://www.herdadedoregato.com',
  },
  {
    id: 'casas-do-regato',
    logo: { file: 'casas-do-regato', width: 552, height: 679, svg: true },
    name: 'Casas do Regato',
    sector: { pt: 'Turismo rural', en: 'Rural tourism' },
    location: 'Herdade do Regato',
    description: {
      pt: 'Casas de campo com piscina na Herdade do Regato — alojamento de turismo em espaço rural, entre o olival e o silêncio do campo.',
      en: 'Country houses with a swimming pool at Herdade do Regato — rural tourism accommodation set among the olive groves.',
    },
    registration: { pt: 'Casa de Campo · RNET n.º 3692', en: 'Country house · RNET no. 3692' },
    image: 'casas',
    imageAlt: {
      pt: 'Piscina das Casas do Regato ao fim da tarde, sob a pérgula',
      en: 'The Casas do Regato pool in the late afternoon, beneath the pergola',
    },
    url: 'https://www.herdadedoregato.com',
  },
];
