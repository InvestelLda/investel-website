/**
 * Reconhecimento e Distinções — conteúdo da secção (PT/EN).
 *
 * Para acrescentar uma distinção: adicionar um objeto a `distinctions`, no
 * grupo certo. Para um ano novo numa distinção existente: acrescentá-lo a
 * `years`. Selos novos: copiar o original para assets/source/logos/distincoes/,
 * acrescentá-lo a scripts/build-badges.mjs e correr `node scripts/build-badges.mjs`
 * (gera public/logos/<nome>.png e .webp com fundo transparente).
 *
 * Regras: só distinções confirmadas, com os anos reais. Apoios financeiros
 * (PRR, LEADER) ficam no bloco UE do rodapé (src/content/site.ts → euFunding).
 */
import type { Lang } from './i18n';

type L = Record<Lang, string>;

export type RecognitionGroup = 'business' | 'sustainability' | 'tourism';

/** Textos da secção. */
export const recognitionCopy: Record<
  Lang,
  {
    eyebrow: string;
    title: string;
    intro: string;
    groups: { id: RecognitionGroup; title: string; text: string }[];
    yearsLabel: string;
    validUntil: string;
  }
> = {
  pt: {
    eyebrow: 'Reconhecimento e Distinções',
    title: 'Um percurso de mérito e reconhecimento.',
    intro:
      'Ao longo do seu percurso, a Investel tem sido distinguida pelo seu desempenho empresarial e pela qualidade dos serviços desenvolvidos nas áreas da hotelaria, turismo, restauração e organização de eventos.',
    groups: [
      { id: 'business', title: 'Distinções empresariais', text: 'Reconhecimento do desempenho económico e financeiro da empresa.' },
      { id: 'sustainability', title: 'Sustentabilidade e ESG', text: 'Compromisso com uma gestão ambiental, social e de governação responsável.' },
      { id: 'tourism', title: 'Turismo', text: 'Distinções atribuídas aos estabelecimentos da Investel.' },
    ],
    yearsLabel: 'Anos',
    validUntil: 'Válido até',
  },
  en: {
    eyebrow: 'Recognition and Awards',
    title: 'A track record of merit and recognition.',
    intro:
      'Throughout its history, Investel has been recognised for its business performance and for the quality of its services in hospitality, tourism, food service and event organisation.',
    groups: [
      { id: 'business', title: 'Business distinctions', text: 'Recognition of the company’s economic and financial performance.' },
      { id: 'sustainability', title: 'Sustainability and ESG', text: 'A commitment to responsible environmental, social and governance management.' },
      { id: 'tourism', title: 'Tourism', text: 'Distinctions awarded to Investel’s establishments.' },
    ],
    yearsLabel: 'Years',
    validUntil: 'Valid until',
  },
};

export interface Distinction {
  id: string;
  group: RecognitionGroup;
  name: L;
  /** Quem foi distinguido: a Investel ou um dos seus estabelecimentos. */
  holder?: string;
  /** Entidade, programa ou categoria. */
  detail?: L;
  /** Anos, um a um, por ordem cronológica. */
  years: number[];
  /** Data de validade indicada no selo (AAAA-MM-DD). */
  validUntil?: string;
  /** Selo oficial em public/logos/<file>.png e .webp. */
  logo: { file: string; width: number; height: number };
}

export const distinctions: Distinction[] = [
  // ── Distinções empresariais
  {
    id: 'pme-excelencia',
    group: 'business',
    name: { pt: 'PME Excelência', en: 'PME Excelência' },
    holder: 'Investel',
    years: [2010, 2011, 2012, 2013, 2014, 2015],
    logo: { file: 'pme-excelencia', width: 136, height: 176 },
  },
  {
    id: 'pme-lider',
    group: 'business',
    name: { pt: 'PME Líder', en: 'PME Líder' },
    holder: 'Investel',
    years: [2017, 2018, 2020, 2021, 2022, 2024, 2025],
    logo: { file: 'pme-lider', width: 145, height: 176 },
  },

  // ── Sustentabilidade e ESG
  {
    id: 'esg-engaged',
    group: 'sustainability',
    name: { pt: 'ESG Engaged', en: 'ESG Engaged' },
    holder: 'Investel',
    detail: {
      pt: 'Programa Empresas Turismo 360° · Turismo de Portugal',
      en: 'Empresas Turismo 360° programme · Turismo de Portugal',
    },
    years: [2024, 2025],
    logo: { file: 'esg-engaged', width: 176, height: 176 },
  },
  {
    id: 'igualdade-salarial',
    group: 'sustainability',
    name: { pt: 'Igualdade Salarial', en: 'Equal Pay seal' },
    holder: 'Investel',
    years: [2024],
    logo: { file: 'igualdade-salarial', width: 350, height: 176 },
  },
  {
    id: 'eficiencia-energetica',
    group: 'sustainability',
    name: { pt: 'Eficiência Energética', en: 'Energy Efficiency seal' },
    detail: { pt: 'AHRESP · ERSE', en: 'AHRESP · ERSE' },
    years: [],
    validUntil: '2027-01-20',
    logo: { file: 'eficiencia-energetica', width: 176, height: 176 },
  },

  // ── Turismo
  {
    id: 'wedding-awards',
    group: 'tourism',
    name: { pt: 'Wedding Awards', en: 'Wedding Awards' },
    holder: 'Herdade do Regato',
    detail: { pt: 'Casamentos.pt · Espaços para casamentos', en: 'Casamentos.pt · Wedding venues' },
    years: [2022, 2023, 2024, 2025, 2026],
    logo: { file: 'wedding-awards', width: 176, height: 176 },
  },
  {
    id: 'utilidade-turistica',
    group: 'tourism',
    name: { pt: 'Utilidade Turística', en: 'Tourism Utility status' },
    holder: 'Hotel Rainha D. Amélia, Arts & Leisure',
    detail: { pt: 'Classificação definitiva', en: 'Definitive classification' },
    years: [1994],
    logo: { file: 'utilidade-turistica', width: 443, height: 176 },
  },
];
