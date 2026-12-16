/**
 * Configuração institucional central.
 *
 * Tudo o que é dado factual da empresa vive aqui. Campos a `null` não são
 * apresentados no site — preencha-os apenas com informação confirmada.
 * Ver docs/PENDENTES.md.
 */
export const site = {
  domain: 'https://investel.pt',
  brand: 'INVESTEL',

  legal: {
    /** Denominação social — usar sempre por extenso em contexto legal. */
    name: 'Investel – Investimentos Hoteleiros, Lda.',
    /** Nome comercial, usado no restante texto do site. */
    tradeName: 'Investel',
    /** NIPC / número único de matrícula (Portal da Transparência, RNT, registos empresariais). */
    nipc: '502 449 390',
    /** Tipo de sociedade (art. 171.º do Código das Sociedades Comerciais). */
    type: { pt: 'Sociedade por quotas', en: 'Private limited company (sociedade por quotas)' },
    /** Conservatória onde está matriculada — confirmar na certidão permanente. */
    registry: { pt: 'Conservatória do Registo Comercial de Castelo Branco', en: 'Castelo Branco Commercial Registry Office' },
    /**
     * Capital social — OBRIGATÓRIO no site para sociedades por quotas (art. 171.º, n.º 2, CSC).
     * Preencher com o valor da certidão permanente, ex.: '50 000,00 €'. Enquanto for null não é mostrado.
     */
    capital: null as string | null,
    /** Sede (art. 171.º CSC). */
    seat: 'Rua de Santiago, 15, 6000-179 Castelo Branco',
    /** Código de atividade económica principal. */
    cae: '55111',
  },

  /** Entidade de Resolução Alternativa de Litígios competente (Lei 144/2015, art. 18.º). Castelo Branco não tem centro regional → CNIACC. */
  ral: {
    name: 'CNIACC – Centro Nacional de Informação e Arbitragem de Conflitos de Consumo',
    url: 'https://www.cniacc.pt',
  },

  /**
   * Financiamento europeu — obrigação de publicidade dos beneficiários do PRR
   * (emblema da UE + "Financiado pela União Europeia – NextGenerationEU" + descrição no sítio web).
   * Fonte: Portal da Transparência (beneficiário 502449390, 2 projetos).
   */
  euFunding: {
    enabled: true,
    transparencyUrl: 'https://transparencia.gov.pt/pt/fundos-europeus/prr/beneficiarios-projetos/beneficiario/502449390/',
    /** Acrescentar aqui cada projeto (nome, objetivo, montantes) quando confirmado. */
    projects: [] as { name: { pt: string; en: string }; summary?: { pt: string; en: string } }[],
  },

  contact: {
    /** E-mail institucional da Investel (Direção). */
    email: 'direcao.inv@outlook.com' as string | null,
    /** Morada associada à empresa em diretórios públicos — confirmar se é a sede registada. */
    address: {
      street: 'Rua de Santiago, 15',
      postalCode: '6000-179',
      locality: 'Castelo Branco',
      country: 'Portugal',
    } as { street: string; postalCode: string; locality: string; country: string } | null,
    /** Perfil oficial de LinkedIn — não foi encontrado nenhum. */
    linkedin: null as string | null,
  },

  /**
   * Contactos das operações, apresentados na secção Contactos.
   * Telefones de rede fixa: a nota de custo da chamada é obrigatória (DL 59/2021).
   */
  directory: [
    {
      id: 'investel',
      name: 'Investel',
      logo: null as { file: string; width: number; height: number; svg?: boolean } | null,
      role: { pt: 'Direção · Assuntos institucionais', en: 'Management · Corporate enquiries' },
      address: ['Rua de Santiago, 15', '6000-179 Castelo Branco'],
      phone: null as string | null,
      email: 'direcao.inv@outlook.com' as string | null,
      url: null as string | null,
      registrations: [] as { pt: string; en: string }[],
    },
    {
      id: 'hotel',
      name: 'Hotel Rainha D. Amélia, Arts & Leisure',
      logo: { file: 'hotel-rainha-d-amelia', width: 1059, height: 270 } as { file: string; width: number; height: number; svg?: boolean } | null,
      role: { pt: 'Reservas · Reuniões e eventos', en: 'Bookings · Meetings and events' },
      address: ['Rua de Santiago, 15', '6000-179 Castelo Branco'],
      phone: '+351 272 348 800',
      email: 'geral@hotelrainhadamelia.pt' as string | null,
      url: 'https://www.hotelrainhadamelia.pt',
      /** Registo Nacional dos Empreendimentos Turísticos (obrigatório na divulgação de alojamento). */
      registrations: [{ pt: 'Hotel ★★★★ · RNET n.º 18', en: '4-star hotel · RNET no. 18' }],
    },
    {
      id: 'herdade',
      name: 'Herdade do Regato',
      logo: { file: 'herdade-do-regato-conjunto', width: 1767, height: 1186, svg: true } as { file: string; width: number; height: number; svg?: boolean } | null,
      role: { pt: 'Eventos · O Lagar · Casas do Regato', en: 'Events · O Lagar · Casas do Regato' },
      address: ['Rua Batista, 9', '6000-610 Póvoa de Rio de Moinhos'],
      phone: '+351 272 431 207',
      email: 'geral@herdadedoregato.com' as string | null,
      url: 'https://www.herdadedoregato.com',
      registrations: [{ pt: 'Casas do Regato · Casa de Campo · RNET n.º 3692', en: 'Casas do Regato · Country house · RNET no. 3692' }],
    },
  ],

  /**
   * Endpoint do formulário de contacto (POST JSON). Definido em .env como
   * VITE_CONTACT_ENDPOINT. Compatível com Formspree, Web3Forms, Getform,
   * Basin ou uma função própria. Sem endpoint, o formulário recorre ao e-mail
   * institucional (mailto) se existir; caso contrário informa o visitante.
   */
  contactEndpoint: (import.meta.env?.VITE_CONTACT_ENDPOINT as string | undefined) || null,
  /** Chave pública opcional exigida por alguns serviços (ex.: Web3Forms "access_key"). */
  contactAccessKey: (import.meta.env?.VITE_CONTACT_ACCESS_KEY as string | undefined) || null,
} as const;

export type Site = typeof site;
