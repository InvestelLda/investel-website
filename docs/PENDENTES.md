# Pendentes antes de publicar

Nada foi inventado. O que não estava confirmado ficou fora do site ou está assinalado abaixo.

## ⚠️ Obrigatório e em falta

| Item | Porquê | Onde preencher |
|---|---|---|
| **Capital social** (ex.: `50 000,00 €`) | Art. 171.º, n.º 2, do Código das Sociedades Comerciais: as sociedades por quotas têm de indicar o capital social nos sítios na Internet. Ver certidão permanente. | `src/content/site.ts → legal.capital` |
| **Projetos PRR** (nome e breve descrição dos 2 projetos) | Beneficiários do PRR têm de descrever a operação e destacar o apoio da UE no seu sítio web. O site já mostra o emblema da UE, "Financiado pela União Europeia – NextGenerationEU" e o link para o Portal da Transparência. | `src/content/site.ts → euFunding.projects` |
| **Barra de logótipos PRR / República Portuguesa** | O Guia de Comunicação do PRR pede a barra oficial (PRR + República Portuguesa + UE). Descarregar os ficheiros oficiais em recuperarportugal.gov.pt e enviar-mos. | — |

## Obrigações legais já cumpridas no site

| Obrigação | Base legal | Onde está |
|---|---|---|
| Firma, tipo de sociedade, sede, conservatória, NIPC/matrícula | Art. 171.º CSC; DL 7/2004 (art. 10.º) | Rodapé → "Identificação da empresa"; Termos de Utilização |
| Livro de Reclamações Eletrónico, em destaque | DL 156/2005 (na redação atual) | Rodapé |
| Entidade de Resolução Alternativa de Litígios (CNIACC — competente em Castelo Branco, sem centro regional) | Lei 144/2015, art. 18.º | Rodapé + Termos |
| N.º de registo RNET do alojamento divulgado (Hotel n.º 18; Casas do Regato n.º 3692) | DL 39/2008 / Turismo de Portugal | Portefólio, Contactos, Termos |
| Custo da chamada junto aos telefones | DL 59/2021 | Contactos |
| Política de Privacidade (RGPD) + consentimento no formulário | RGPD; Lei 58/2019 | Rodapé; formulário |
| Política de Cookies + banner (aceitar/rejeitar/personalizar) | Lei 41/2004; RGPD | Rodapé; banner |
| Publicidade do financiamento europeu (PRR) | Reg. (UE) 2021/241, art. 34.º; Guia de Comunicação PRR | Rodapé (bloco branco com emblema UE) |

A plataforma europeia de resolução de litígios em linha (ODR) foi encerrada em julho de 2025, por isso não é preciso link.

## A confirmar (aparece no site)

| Item | Valor usado | Fonte | Onde alterar |
|---|---|---|---|
| NIPC | 502 449 390 | Portal da Transparência e RNT (Turismo de Portugal) — confirmado | `src/content/site.ts → legal.nipc` |
| Conservatória | C.R.C. de Castelo Branco | Diretório empresarial — confirmar na certidão permanente | `site.ts → legal.registry` |
| Morada | Rua de Santiago, 15, 6000-179 Castelo Branco | Diretórios empresariais (CAE 55111) — é também a morada do Hotel | `site.ts → contact.address` — confirmar se é a sede registada |
| Website Herdade do Regato / O Lagar / Casas do Regato | herdadedoregato.com | VisitPortugal, Lifecooler, Center of Portugal (2026) — não consegui abrir o site daqui | `src/content/portfolio.ts` |
| Website Hotel | hotelrainhadamelia.pt | Verificado (página carregada) | — |
| Relação jurídica com cada ativo | Redação neutra: "Ativos e operações associados à atividade da Investel" | — | Ajustar em `i18n.ts → portfolio.intro` depois de confirmada a estrutura societária |

## Contactos (integrados)

| Entidade | Morada | Telefone | E-mail | Fonte |
|---|---|---|---|---|
| Investel (Direção) | Rua de Santiago, 15, 6000-179 Castelo Branco | — | direcao.inv@outlook.com | Indicado pelo Nuno |
| Hotel Rainha D. Amélia | Rua de Santiago, 15, 6000-179 Castelo Branco | +351 272 348 800 | geral@hotelrainhadamelia.pt | RNT (Turismo de Portugal), VisitPortugal |
| Herdade do Regato · O Lagar · Casas do Regato | Rua Batista, 9, 6000-610 Póvoa de Rio de Moinhos | +351 272 431 207 | geral@herdadedoregato.com | RNT (Turismo de Portugal), site da Herdade |

Editar em `src/content/site.ts → directory`. Junto aos telefones aparece "Chamada para a rede fixa nacional" (DL 59/2021).
Com o e-mail da Investel definido, o formulário abre o programa de e-mail do visitante enquanto não houver um serviço de envio configurado.
Sugestão: um e-mail no domínio (ex.: direcao@investel.pt) transmite mais credibilidade do que um endereço outlook.com.

## Em falta (não aparece até ser preenchido)

- **Perfil LinkedIn** oficial (não foi encontrado) → `site.ts → contact.linkedin`
- **Logótipo oficial** da Investel — usado um wordmark tipográfico provisório (`src/components/Wordmark.tsx`)
- Logótipos dos ativos: integrados a partir de imagens pequenas (393 px e 194 px). Se existirem em SVG ou alta resolução, colocar em `assets/source/logos/` e correr `npm run logos`.

## RGPD, cookies e informação legal (implementado)

- **Banner de cookies** com Aceitar / Rejeitar (mesmo destaque) / Personalizar (Necessários · Preferências · Estatística).
  Escolha guardada 12 meses em `localStorage` (`investel-consent`); volta a ser pedida se a política mudar de versão
  (`POLICY_VERSION` em `src/content/legal.ts`). Link **Gerir cookies** no rodapé.
- Scripts opcionais futuros (ex.: estatística) devem ser carregados apenas se `hasConsent('analytics')` (`src/consent.ts`).
- **Política de Privacidade** (RGPD completo), **Política de Cookies** (com tabela) e **Termos de Utilização** — todos PT/EN,
  com data de atualização; abrem também por link direto: `#privacidade`, `#cookies`, `#termos`.
- **Livro de Reclamações Eletrónico** em destaque no rodapé (obrigatório — DL 156/2005, alterado pelo DL 74/2017).
- Formulário: consentimento obrigatório + registo de data/versão da política no envio; assunto "Proteção de dados (RGPD)".
- Denominação legal **Investel – Investimentos Hoteleiros, Lda.** no texto institucional, nos contactos, no rodapé e nos metadados.

**A rever:**
- Os textos legais são um modelo prudente, mas devem ser lidos por um jurista/contabilista antes de publicar.
- **RAL (Lei 144/2015):** está uma menção genérica ao Portal do Consumidor. Se a Investel aderiu a um centro de arbitragem
  (ex.: o da região Centro), indicar o nome, contactos e website desse centro nos Termos.
- O Livro de Reclamações Eletrónico exige que a empresa esteja registada na plataforma (livroreclamacoes.pt) e tenha um e-mail
  para receber as reclamações. O ícone oficial da DGC pode substituir o botão atual.

## Formulário de contacto

O formulário valida campos, tem proteção anti-spam (honeypot) e consentimento RGPD, mas precisa de um destino:

1. Criar uma conta num serviço de formulários (ex.: Formspree, Web3Forms, Getform) e obter o endpoint.
2. Copiar `.env.example` para `.env` e preencher `VITE_CONTACT_ENDPOINT` (e `VITE_CONTACT_ACCESS_KEY` se o serviço o pedir).
3. `npm run build`.

Comportamento atual sem endpoint: se houver e-mail institucional definido, abre o programa de e-mail (mailto);
se não houver, informa o visitante de que o envio ainda não está ativo.

## Fotografia

- **Resolução**: as melhores fotografias disponíveis da Herdade têm 1344–1920 px e algumas (O Lagar) 860 px.
  Ficam bem em ecrã normal mas suaves em ecrãs retina. A pasta *Desktop\Herdade do Regato* deve ter os
  originais em alta resolução — substituir em `assets/source/` (mesmo nome) e correr `npm run images`.
- **Hotel**: usada a fotografia da Suite Cargaleiro enviada. Restantes (quartos, sala de pequeno-almoço)
  estão em `assets/source/` para uso futuro.
- **Créditos fotográficos**: confirmar autoria/licença das fotografias profissionais da Herdade (algumas vêm do site e de casamentos.pt).
