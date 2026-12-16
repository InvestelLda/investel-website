/**
 * Textos legais (RGPD, cookies, termos). PT e EN.
 * Marcadores substituídos automaticamente: {company} {nipc} {address} {email} {type} {registry} {capital} {ral} {ralUrl}
 *
 * Nota: estes textos são um modelo sólido e prudente, mas devem ser revistos
 * por um jurista antes da publicação definitiva.
 */
export type LegalDoc = 'privacy' | 'cookies' | 'terms';

export interface LegalSection {
  h: string;
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface LegalText {
  title: string;
  updatedLabel: string;
  intro?: string;
  sections: LegalSection[];
}

export const LEGAL_UPDATED = '2026-12-06';
export const POLICY_VERSION = '2026-12';

export const legal: Record<'pt' | 'en', Record<LegalDoc, LegalText>> = {
  pt: {
    privacy: {
      title: 'Política de Privacidade',
      updatedLabel: 'Última atualização',
      intro:
        'A {company} respeita a sua privacidade e trata os dados pessoais de acordo com o Regulamento Geral sobre a Proteção de Dados (Regulamento (UE) 2016/679 — RGPD) e a Lei n.º 58/2019, de 8 de agosto.',
      sections: [
        {
          h: '1. Responsável pelo tratamento',
          p: ['{company}, NIPC {nipc}, com morada em {address}. Contacto para questões de privacidade: {email}.'],
        },
        {
          h: '2. Dados que recolhemos',
          list: [
            'Dados que nos envia através do formulário de contacto: nome, e-mail, empresa (opcional), assunto e mensagem.',
            'Registo do seu consentimento: data, hora e versão da política aceite.',
            'Dados técnicos estritamente necessários ao funcionamento do website (por exemplo, registos do servidor de alojamento, como endereço IP e data do pedido), conservados pelo prestador de alojamento por razões de segurança.',
          ],
          p: ['Não recolhemos categorias especiais de dados e pedimos-lhe que não as inclua nas mensagens.'],
        },
        {
          h: '3. Finalidades e fundamentos de licitude',
          table: {
            head: ['Finalidade', 'Fundamento (art. 6.º RGPD)'],
            rows: [
              ['Responder a pedidos de informação, parcerias ou oportunidades de negócio', 'Consentimento (al. a) e diligências pré-contratuais (al. b)'],
              ['Gerir a relação institucional e comercial daí resultante', 'Execução de contrato (al. b) e interesse legítimo (al. f)'],
              ['Cumprir obrigações legais, fiscais ou regulatórias', 'Obrigação jurídica (al. c)'],
              ['Garantir a segurança do website e prevenir abusos', 'Interesse legítimo (al. f)'],
            ],
          },
        },
        {
          h: '4. Prazo de conservação',
          p: [
            'As mensagens recebidas através do formulário são conservadas durante o período necessário para lhes dar resposta e, no máximo, 24 meses após o último contacto, salvo se der origem a uma relação contratual — caso em que se aplicam os prazos legais (por exemplo, 10 anos para documentos contabilísticos e fiscais).',
            'O registo das suas escolhas de cookies é conservado durante 12 meses.',
          ],
        },
        {
          h: '5. Destinatários e subcontratantes',
          p: [
            'Os dados não são vendidos nem cedidos a terceiros para fins comerciais. Podem ter acesso aos dados, na estrita medida do necessário, prestadores de serviços que atuam por conta da Investel (alojamento do website e serviço de receção de formulários), vinculados por contrato e por obrigações de confidencialidade nos termos do artigo 28.º do RGPD, bem como autoridades públicas quando exigido por lei.',
          ],
        },
        {
          h: '6. Transferências internacionais',
          p: [
            'Privilegiamos prestadores com servidores no Espaço Económico Europeu. Caso algum prestador trate dados fora do EEE, a transferência só ocorrerá com garantias adequadas — decisão de adequação da Comissão Europeia ou cláusulas contratuais-tipo.',
          ],
        },
        {
          h: '7. Os seus direitos',
          list: [
            'Acesso aos seus dados (art. 15.º)',
            'Retificação de dados inexatos ou incompletos (art. 16.º)',
            'Apagamento — "direito a ser esquecido" (art. 17.º)',
            'Limitação do tratamento (art. 18.º)',
            'Portabilidade dos dados (art. 20.º)',
            'Oposição ao tratamento baseado em interesse legítimo (art. 21.º)',
            'Retirar o consentimento a qualquer momento, sem comprometer a licitude do tratamento anterior (art. 7.º)',
          ],
          p: [
            'Para exercer os seus direitos, contacte-nos através de {email} ou do formulário de contacto (assunto "Proteção de dados"). Responderemos no prazo máximo de um mês. Poderemos pedir prova de identidade para proteger os seus dados.',
            'Tem ainda o direito de apresentar reclamação à Comissão Nacional de Proteção de Dados — CNPD (www.cnpd.pt).',
          ],
        },
        {
          h: '8. Segurança',
          p: [
            'Aplicamos medidas técnicas e organizativas adequadas para proteger os dados pessoais contra perda, acesso não autorizado ou divulgação, incluindo comunicação cifrada (HTTPS) e acesso restrito à informação.',
          ],
        },
        {
          h: '9. Menores',
          p: ['Este website destina-se a adultos e a entidades empresariais. Não recolhemos intencionalmente dados de menores de 16 anos.'],
        },
        {
          h: '10. Alterações a esta política',
          p: ['Esta política pode ser atualizada. A versão em vigor está sempre disponível neste website, com a respetiva data de atualização.'],
        },
      ],
    },

    cookies: {
      title: 'Política de Cookies',
      updatedLabel: 'Última atualização',
      intro:
        'Esta política explica como o website da {company} utiliza cookies e tecnologias semelhantes (como o armazenamento local do navegador), nos termos da Lei n.º 41/2004 e do RGPD.',
      sections: [
        {
          h: 'O que são cookies?',
          p: [
            'Cookies são pequenos ficheiros de texto guardados no seu dispositivo quando visita um website. Tecnologias semelhantes, como o armazenamento local (localStorage), funcionam de forma equivalente e estão abrangidas por esta política.',
          ],
        },
        {
          h: 'Que categorias utilizamos?',
          table: {
            head: ['Categoria', 'Para que serve', 'Consentimento'],
            rows: [
              ['Estritamente necessários', 'Funcionamento básico e segurança do website; guardar as suas escolhas sobre cookies.', 'Não necessário — sempre ativos'],
              ['Preferências', 'Lembrar opções como o idioma.', 'Só com o seu consentimento'],
              ['Estatística', 'Medir visitas de forma agregada para melhorar o website.', 'Só com o seu consentimento'],
            ],
          },
          p: [
            'Neste momento, o website não instala cookies de preferências, de estatística nem de publicidade, e não utiliza serviços de terceiros (os tipos de letra e as imagens são servidos a partir do próprio domínio). Se estas categorias vierem a ser usadas, só serão ativadas depois de as aceitar, e esta política será atualizada com a lista detalhada.',
          ],
        },
        {
          h: 'Lista detalhada',
          table: {
            head: ['Nome', 'Tipo', 'Finalidade', 'Duração'],
            rows: [['investel-consent', 'Armazenamento local · necessário · próprio', 'Guarda as suas escolhas sobre cookies e a data do consentimento', '12 meses']],
          },
        },
        {
          h: 'Como gerir ou retirar o consentimento',
          p: [
            'Pode alterar as suas escolhas a qualquer momento através da ligação "Gerir cookies", no rodapé do website. Pode também apagar ou bloquear cookies nas definições do seu navegador (Chrome, Edge, Firefox, Safari); bloquear os cookies necessários pode afetar o funcionamento do website.',
          ],
        },
        {
          h: 'Mais informação',
          p: ['Para questões sobre esta política, contacte-nos através de {email} ou do formulário de contacto. Consulte também a nossa Política de Privacidade.'],
        },
      ],
    },

    terms: {
      title: 'Termos de Utilização',
      updatedLabel: 'Última atualização',
      sections: [
        {
          h: 'Identificação do prestador',
          p: [
            'Este website é propriedade e da responsabilidade da {company}, {type}, com sede em {address}, matriculada na {registry} sob o número único de matrícula e de pessoa coletiva {nipc}{capital}. Contacto: {email}.',
          ],
        },
        {
          h: 'Registos turísticos',
          p: [
            'Os empreendimentos turísticos apresentados estão inscritos no Registo Nacional dos Empreendimentos Turísticos (RNET), gerido pelo Turismo de Portugal, I.P.: Hotel Rainha D. Amélia, Arts & Leisure — Hotel de 4 estrelas, RNET n.º 18; Casas do Regato — Turismo no Espaço Rural, Casa de Campo, RNET n.º 3692.',
          ],
        },
        {
          h: 'Objeto',
          p: [
            'O website tem natureza institucional e informativa. A informação apresentada não constitui oferta pública, proposta contratual, recomendação de investimento nem aconselhamento de qualquer natureza.',
          ],
        },
        {
          h: 'Propriedade intelectual',
          p: [
            'Os conteúdos do website — textos, fotografias, logótipos, marcas e design — pertencem à Investel ou aos respetivos titulares e estão protegidos por lei. Não é permitida a sua reprodução, distribuição ou alteração sem autorização prévia e escrita.',
          ],
        },
        {
          h: 'Ligações externas',
          p: [
            'O website contém ligações para websites dos ativos e operações apresentados e de terceiros. A Investel não é responsável pelo conteúdo, pela disponibilidade ou pelas políticas de privacidade desses websites.',
          ],
        },
        {
          h: 'Responsabilidade',
          p: [
            'A Investel procura manter a informação exata e atualizada, mas não garante a ausência de erros ou interrupções e não se responsabiliza por danos resultantes da utilização do website, salvo nos casos previstos na lei.',
          ],
        },
        {
          h: 'Livro de Reclamações e resolução de litígios',
          p: [
            'Nos termos do Decreto-Lei n.º 156/2005, de 15 de setembro, na redação atual, dispomos de Livro de Reclamações em formato físico e eletrónico, acessível em www.livroreclamacoes.pt.',
            'Em caso de litígio de consumo, o consumidor pode recorrer à entidade de Resolução Alternativa de Litígios de consumo competente para a área de Castelo Branco: {ral} ({ralUrl}), nos termos da Lei n.º 144/2015, de 8 de setembro. Mais informação no Portal do Consumidor: www.consumidor.gov.pt.',
          ],
        },
        {
          h: 'Lei aplicável e foro',
          p: ['Estes termos regem-se pela lei portuguesa. Para a resolução de qualquer litígio é competente o foro da comarca de Castelo Branco, sem prejuízo das normas legais imperativas aplicáveis a consumidores.'],
        },
      ],
    },
  },

  en: {
    privacy: {
      title: 'Privacy Policy',
      updatedLabel: 'Last updated',
      intro:
        '{company} respects your privacy and processes personal data in accordance with the General Data Protection Regulation (Regulation (EU) 2016/679 — GDPR) and Portuguese Law no. 58/2019 of 8 August.',
      sections: [
        {
          h: '1. Data controller',
          p: ['{company}, Portuguese tax ID {nipc}, address: {address}. Privacy contact: {email}.'],
        },
        {
          h: '2. Data we collect',
          list: [
            'Data you send us through the contact form: name, email, company (optional), subject and message.',
            'A record of your consent: date, time and the version of the policy accepted.',
            'Technical data strictly necessary to operate the website (such as hosting server logs, including IP address and request date), kept by the hosting provider for security purposes.',
          ],
          p: ['We do not collect special categories of data and ask you not to include them in your messages.'],
        },
        {
          h: '3. Purposes and legal bases',
          table: {
            head: ['Purpose', 'Legal basis (Art. 6 GDPR)'],
            rows: [
              ['Replying to enquiries about information, partnerships or business opportunities', 'Consent (a) and pre-contractual steps (b)'],
              ['Managing any resulting institutional or commercial relationship', 'Performance of a contract (b) and legitimate interest (f)'],
              ['Complying with legal, tax or regulatory obligations', 'Legal obligation (c)'],
              ['Keeping the website secure and preventing abuse', 'Legitimate interest (f)'],
            ],
          },
        },
        {
          h: '4. Retention',
          p: [
            'Messages received through the form are kept for as long as needed to reply and for no longer than 24 months after the last contact, unless they lead to a contractual relationship — in which case statutory periods apply (for example, 10 years for accounting and tax records).',
            'The record of your cookie choices is kept for 12 months.',
          ],
        },
        {
          h: '5. Recipients and processors',
          p: [
            'Your data is never sold or passed on to third parties for marketing. It may be accessed, strictly as needed, by service providers acting on Investel’s behalf (website hosting and form delivery), bound by contract and confidentiality under Article 28 GDPR, and by public authorities where required by law.',
          ],
        },
        {
          h: '6. International transfers',
          p: [
            'We favour providers with servers in the European Economic Area. If any provider processes data outside the EEA, transfers will only take place with appropriate safeguards — a European Commission adequacy decision or standard contractual clauses.',
          ],
        },
        {
          h: '7. Your rights',
          list: [
            'Access to your data (Art. 15)',
            'Rectification of inaccurate or incomplete data (Art. 16)',
            'Erasure — the “right to be forgotten” (Art. 17)',
            'Restriction of processing (Art. 18)',
            'Data portability (Art. 20)',
            'Objection to processing based on legitimate interest (Art. 21)',
            'Withdrawing consent at any time, without affecting prior lawful processing (Art. 7)',
          ],
          p: [
            'To exercise your rights, contact us at {email} or through the contact form (subject "Data protection"). We will reply within one month. We may ask for proof of identity to protect your data.',
            'You also have the right to lodge a complaint with the Portuguese Data Protection Authority — CNPD (www.cnpd.pt).',
          ],
        },
        {
          h: '8. Security',
          p: ['We apply appropriate technical and organisational measures to protect personal data against loss, unauthorised access or disclosure, including encrypted communication (HTTPS) and restricted access.'],
        },
        {
          h: '9. Children',
          p: ['This website is intended for adults and businesses. We do not knowingly collect data from children under 16.'],
        },
        {
          h: '10. Changes to this policy',
          p: ['This policy may be updated. The current version is always available on this website, together with its date.'],
        },
      ],
    },

    cookies: {
      title: 'Cookie Policy',
      updatedLabel: 'Last updated',
      intro:
        'This policy explains how the {company} website uses cookies and similar technologies (such as the browser’s local storage), under Portuguese Law no. 41/2004 and the GDPR.',
      sections: [
        {
          h: 'What are cookies?',
          p: ['Cookies are small text files stored on your device when you visit a website. Similar technologies, such as local storage, work in an equivalent way and are covered by this policy.'],
        },
        {
          h: 'Which categories do we use?',
          table: {
            head: ['Category', 'Purpose', 'Consent'],
            rows: [
              ['Strictly necessary', 'Basic operation and security of the website; storing your cookie choices.', 'Not required — always on'],
              ['Preferences', 'Remembering options such as language.', 'Only with your consent'],
              ['Analytics', 'Measuring visits in aggregate to improve the website.', 'Only with your consent'],
            ],
          },
          p: [
            'At present the website sets no preference, analytics or advertising cookies and uses no third-party services (fonts and images are served from our own domain). If these categories are introduced, they will only be activated after you accept them, and this policy will be updated with a detailed list.',
          ],
        },
        {
          h: 'Detailed list',
          table: {
            head: ['Name', 'Type', 'Purpose', 'Duration'],
            rows: [['investel-consent', 'Local storage · necessary · first-party', 'Stores your cookie choices and the date of consent', '12 months']],
          },
        },
        {
          h: 'Managing or withdrawing consent',
          p: [
            'You can change your choices at any time using the "Manage cookies" link in the footer. You can also delete or block cookies in your browser settings (Chrome, Edge, Firefox, Safari); blocking necessary cookies may affect how the website works.',
          ],
        },
        {
          h: 'More information',
          p: ['For any questions about this policy, contact us at {email} or through the contact form. See also our Privacy Policy.'],
        },
      ],
    },

    terms: {
      title: 'Terms of Use',
      updatedLabel: 'Last updated',
      sections: [
        {
          h: 'Provider identification',
          p: [
            'This website is owned and operated by {company}, a {type}, with its registered office at {address}, registered at the {registry} under the single registration and tax number {nipc}{capital}. Contact: {email}.',
          ],
        },
        {
          h: 'Tourism registrations',
          p: [
            'The tourist establishments presented are listed in the National Register of Tourist Establishments (RNET), managed by Turismo de Portugal, I.P.: Hotel Rainha D. Amélia, Arts & Leisure — 4-star hotel, RNET no. 18; Casas do Regato — rural tourism country house, RNET no. 3692.',
          ],
        },
        {
          h: 'Purpose',
          p: ['This website is institutional and informative. Nothing on it constitutes a public offer, contractual proposal, investment recommendation or advice of any kind.'],
        },
        {
          h: 'Intellectual property',
          p: ['All content — text, photographs, logos, trademarks and design — belongs to Investel or its respective owners and is protected by law. It may not be reproduced, distributed or altered without prior written permission.'],
        },
        {
          h: 'External links',
          p: ['The website links to the websites of the assets and operations presented and to third parties. Investel is not responsible for their content, availability or privacy practices.'],
        },
        {
          h: 'Liability',
          p: ['Investel endeavours to keep information accurate and up to date but does not guarantee that the website is free from errors or interruptions, and is not liable for damages arising from its use, except as provided by law.'],
        },
        {
          h: 'Complaints book and dispute resolution',
          p: [
            'Under Portuguese Decree-Law no. 156/2005 of 15 September, as amended, we provide a Complaints Book in physical and electronic form, available at www.livroreclamacoes.pt.',
            'In the event of a consumer dispute, consumers may refer it to the Alternative Dispute Resolution body with jurisdiction over the Castelo Branco area: {ral} ({ralUrl}), under Law no. 144/2015 of 8 September. More information on the Consumer Portal: www.consumidor.gov.pt.',
          ],
        },
        { h: 'Governing law', p: ['These terms are governed by Portuguese law. The courts of Castelo Branco shall have jurisdiction, without prejudice to mandatory consumer protection rules.'] },
      ],
    },
  },
};
