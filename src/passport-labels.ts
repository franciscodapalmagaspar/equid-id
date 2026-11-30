/**
 * Labels printed in the EU equine identification document, field by field, in
 * French, English and Portuguese, with a reference to the item of Annex II.
 *
 * Source: Commission Implementing Regulation (EU) 2021/963, Annex II (EUR-Lex).
 * Transcribed by hand; verify against the Official Journal before relying on
 * a label for anything legally binding. `fr` is `null` for Section V rows,
 * which are not printed in all three languages in the same document.
 * `fieldPt` is a plain-Portuguese description of the field, not a printed label.
 */
export interface PassportLabel {
  fieldPt: string;
  fr: string | null;
  en: string;
  pt: string;
  annexRef: string;
}

export const PASSPORT_LABELS: readonly PassportLabel[] = [
  {
    "fieldPt": "Espécie",
    "fr": "Espèce:",
    "en": "Species:",
    "pt": "Espécie:",
    "annexRef": "Section I, Part A, item (1)(a)"
  },
  {
    "fieldPt": "Sexo",
    "fr": "Sexe:",
    "en": "Sex:",
    "pt": "Sexo:",
    "annexRef": "Section I, Part A, item (1)(b)"
  },
  {
    "fieldPt": "Data de nascimento",
    "fr": "Date de naissance:",
    "en": "Date of birth:",
    "pt": "Data de nascimento:",
    "annexRef": "Section I, Part A, item (2)(a)"
  },
  {
    "fieldPt": "Local e país de nascimento",
    "fr": "Lieu et pays de naissance:",
    "en": "Place and country of birth:",
    "pt": "Local e país de nascimento:",
    "annexRef": "Section I, Part A, item (2)(b)"
  },
  {
    "fieldPt": "Nome do animal",
    "fr": "Nom (optionnel):",
    "en": "Name (optional):",
    "pt": "Nome (facultativo)",
    "annexRef": "Section I, Part A, item (2)(c)"
  },
  {
    "fieldPt": "Descritivo (cabeçalho)",
    "fr": "Signalement:",
    "en": "Description:",
    "pt": "Descritivo:",
    "annexRef": "Section I, Part A, item (3)"
  },
  {
    "fieldPt": "Pelagem",
    "fr": "Robe:",
    "en": "Colour:",
    "pt": "Pelagem:",
    "annexRef": "Section I, Part A, item (3)(a)"
  },
  {
    "fieldPt": "Cabeça",
    "fr": "Tête:",
    "en": "Head:",
    "pt": "Cabeça:",
    "annexRef": "Section I, Part A, item (3)(b)"
  },
  {
    "fieldPt": "Membro anterior esquerdo",
    "fr": "Ant. G:",
    "en": "Foreleg L:",
    "pt": "Ant. Esq.:",
    "annexRef": "Section I, Part A, item (3)(c)"
  },
  {
    "fieldPt": "Membro anterior direito",
    "fr": "Ant. D:",
    "en": "Foreleg R:",
    "pt": "Ant. Dir.:",
    "annexRef": "Section I, Part A, item (3)(d)"
  },
  {
    "fieldPt": "Membro posterior esquerdo",
    "fr": "Post G:",
    "en": "Hind leg L:",
    "pt": "Post. Esq.:",
    "annexRef": "Section I, Part A, item (3)(e)"
  },
  {
    "fieldPt": "Membro posterior direito",
    "fr": "Post D:",
    "en": "Hind leg R:",
    "pt": "Post. Dir.:",
    "annexRef": "Section I, Part A, item (3)(f)"
  },
  {
    "fieldPt": "Corpo",
    "fr": "Corps:",
    "en": "Body:",
    "pt": "Corpo:",
    "annexRef": "Section I, Part A, item (3)(g)"
  },
  {
    "fieldPt": "Marcas",
    "fr": "Marques:",
    "en": "Markings:",
    "pt": "Marcas:",
    "annexRef": "Section I, Part A, item (3)(h)"
  },
  {
    "fieldPt": "UELN / código único",
    "fr": "Code Unique ou Numéro unique d'identification valable à vie (15 chiffres):",
    "en": "Unique Code or lifer number: (15 digits):",
    "pt": "Código único ou Número único vitalício (15 dígitos):",
    "annexRef": "Section I, Part A, item (4)"
  },
  {
    "fieldPt": "Código de barras",
    "fr": "Code-barres (optionnel)",
    "en": "Bar-Code (optional)",
    "pt": "Código de barras (facultativo)",
    "annexRef": "Section I, Part A, itens (4) e (5)"
  },
  {
    "fieldPt": "Transponder / microchip",
    "fr": "Code du transpondeur (si disponible)",
    "en": "Transponder code (where available)",
    "pt": "Código do transpondedor (se disponível)",
    "annexRef": "Section I, Part A, item (5)"
  },
  {
    "fieldPt": "Sistema de leitura do transponder",
    "fr": "Système de lecture (si différent de ISO 11784)",
    "en": "Reading system (if not ISO 11784)",
    "pt": "Sistema de leitura (se não for ISO 11784)",
    "annexRef": "Section I, Part A, item (5)"
  },
  {
    "fieldPt": "Método alternativo de identificação",
    "fr": "Méthode alternative de vérification d'identité (si applicable)",
    "en": "Alternative method for identity verification (if applicable)",
    "pt": "Método alternativo de verificação da identidade (se aplicável)",
    "annexRef": "Section I, Part A, item (6)"
  },
  {
    "fieldPt": "Grupo sanguíneo / ADN",
    "fr": "Information sur toute autre méthode appropriée donnant des garanties pour vérifier l'identité de l'animal (groupe sanguin/code ADN) (optionnel)",
    "en": "Information on any other appropriate method providing guarantees to verify the identity of the animal (blood group/DNA code) (optional)",
    "pt": "Informações sobre qualquer outro método adequado que ofereça garantias na verificação da identidade do animal (grupo sanguíneo/código ADN) (facultativo)",
    "annexRef": "Section I, Part A, item (7)"
  },
  {
    "fieldPt": "Data (da identificação)",
    "fr": "Date",
    "en": "Date",
    "pt": "Data",
    "annexRef": "Section I, Part A, item (8)"
  },
  {
    "fieldPt": "Local (da identificação)",
    "fr": "Lieu",
    "en": "Place",
    "pt": "Local",
    "annexRef": "Section I, Part A, item (9)"
  },
  {
    "fieldPt": "Assinatura da pessoa qualificada",
    "fr": "Signature de la personne qualifiée (nom en lettres capitales)",
    "en": "Signature of qualified person (name in capital letters)",
    "pt": "Assinatura da pessoa qualificada (nome em maiúsculas)",
    "annexRef": "Section I, Part A, item (10)"
  },
  {
    "fieldPt": "Carimbo da autoridade",
    "fr": "Cachet de l'autorité compétente ou de l'organisme délégué",
    "en": "stamp of competent authority or delegated body",
    "pt": "Carimbo da autoridade competente ou do organismo delegado",
    "annexRef": "Section I, Part A"
  },
  {
    "fieldPt": "Resenho gráfico (título da parte)",
    "fr": "Partie B – Signalement graphique",
    "en": "Part B – Outline Diagram",
    "pt": "Parte B – Resenho gráfico",
    "annexRef": "Section I, Part B"
  },
  {
    "fieldPt": "Castração / alterações (título da parte)",
    "fr": "Partie C – Castration, vérification de la description, autres modifications",
    "en": "Part C – Castration, verification of the description, other modifications",
    "pt": "Parte C – Castração, verificação do descritivo, outras alterações",
    "annexRef": "Section I, Part C"
  },
  {
    "fieldPt": "Castração",
    "fr": "Castration",
    "en": "Castration",
    "pt": "Castração",
    "annexRef": "Section I, Part C"
  },
  {
    "fieldPt": "Identificação",
    "fr": "Identification",
    "en": "Identification",
    "pt": "Identificação",
    "annexRef": "Section I, Part C"
  },
  {
    "fieldPt": "Data e local da castração",
    "fr": "Date et lieu de la castration",
    "en": "Date and place of castration",
    "pt": "Data e local da castração",
    "annexRef": "Section I, Part C"
  },
  {
    "fieldPt": "Verificação do descritivo",
    "fr": "Vérification de la description",
    "en": "Verification of the description",
    "pt": "Verificação do descritivo",
    "annexRef": "Section I, Part C"
  },
  {
    "fieldPt": "Alterações",
    "fr": "Rectifications",
    "en": "Amendments",
    "pt": "Alterações",
    "annexRef": "Section I, Part C, item 1"
  },
  {
    "fieldPt": "Aditamentos",
    "fr": "Adjonctions",
    "en": "Additions",
    "pt": "Aditamentos",
    "annexRef": "Section I, Part C, item 2"
  },
  {
    "fieldPt": "Registo noutra base de dados",
    "fr": "Enregistrement d'un document d'identification dans la base de données d'un autorité compétente ou d'un organisme délégué autre que celui qui a délivré le document original",
    "en": "Registration of an identification document in the database of a competent authority or delegated body other than that which issued the original document",
    "pt": "Registo de um documento de identificação na base de dados de uma autoridade competente ou de um organismo delegado que não seja o que emitiu o documento original",
    "annexRef": "Section I, Part C, item 3"
  },
  {
    "fieldPt": "Código único (repetido no topo das secções)",
    "fr": "Code Unique",
    "en": "Unique Code",
    "pt": "Código Único",
    "annexRef": "Sections I(C), II, III, IV"
  },
  {
    "fieldPt": "Administração de medicamentos (título)",
    "fr": "Administration de médicaments",
    "en": "Administration of medicinal products",
    "pt": "Administração de medicamentos",
    "annexRef": "Section II"
  },
  {
    "fieldPt": "Marca de validação / licença (título)",
    "fr": "Marque de validation ou licence",
    "en": "Validation Mark or Licence",
    "pt": "Marca de validação ou licença",
    "annexRef": "Section III"
  },
  {
    "fieldPt": "Marca de validação válida até",
    "fr": "Marque de validation valable jusque à",
    "en": "Validation mark valid until",
    "pt": "Marca de validação válida até",
    "annexRef": "Section III"
  },
  {
    "fieldPt": "Licença válida até",
    "fr": "Licence valable jusque à",
    "en": "Licence valid until",
    "pt": "Licença válida até",
    "annexRef": "Section III"
  },
  {
    "fieldPt": "Autoridade competente ou organismo delegado",
    "fr": "Autorité compétente ou organisme délégué",
    "en": "Competent authority or delegated body",
    "pt": "Autoridade competente ou organismo delegado",
    "annexRef": "Section III"
  },
  {
    "fieldPt": "Dados do proprietário (título)",
    "fr": "Coordonnées du propriétaire",
    "en": "Details of ownership",
    "pt": "Dados relativos ao proprietário",
    "annexRef": "Section IV"
  },
  {
    "fieldPt": "Data de registo pela organização",
    "fr": "Date d'enregistrement par l'organisation, l'association ou le service officiel",
    "en": "Date of registration by the organisation, association, or official service",
    "pt": "Data de registo pela organização, associação ou serviço oficial",
    "annexRef": "Section IV"
  },
  {
    "fieldPt": "Nome do proprietário",
    "fr": "Nom du propriétaire",
    "en": "Name of owner",
    "pt": "Nome do proprietário",
    "annexRef": "Section IV"
  },
  {
    "fieldPt": "Endereço do proprietário",
    "fr": "Adresse du propriétaire",
    "en": "Address of owner",
    "pt": "Endereço do proprietário",
    "annexRef": "Section IV"
  },
  {
    "fieldPt": "Nacionalidade do proprietário",
    "fr": "Nationalité du propriétaire",
    "en": "Nationality of owner",
    "pt": "Nacionalidade do proprietário",
    "annexRef": "Section IV"
  },
  {
    "fieldPt": "Assinatura do proprietário",
    "fr": "Signature du propriétaire",
    "en": "Signature of owner",
    "pt": "Assinatura do proprietário",
    "annexRef": "Section IV"
  },
  {
    "fieldPt": "Carimbo da organização e assinatura",
    "fr": "Cachet de l'organisation, association ou service officiel et signature",
    "en": "Organisation, association or official service stamp and signature",
    "pt": "Carimbo da organização, associação ou serviço oficial e assinatura",
    "annexRef": "Section IV"
  },
  {
    "fieldPt": "Associação de criadores emissora",
    "fr": null,
    "en": "Name of issuing breed society or competent authority",
    "pt": "Nome da associação de criadores ou da autoridade competente emissora",
    "annexRef": "Section V, Part I, item 1"
  },
  {
    "fieldPt": "Nome no livro genealógico",
    "fr": null,
    "en": "Name of breeding book",
    "pt": "Nome no livro genealógico",
    "annexRef": "Section V, Part I, item 2"
  },
  {
    "fieldPt": "Nome da raça",
    "fr": null,
    "en": "Name of breed",
    "pt": "Nome da raça",
    "annexRef": "Section V, Part I, item 3"
  },
  {
    "fieldPt": "Nome do animal e país de nascimento",
    "fr": null,
    "en": "Name and commercial name of animal and code of country of birth",
    "pt": "Nome e nome comercial do animal e código do país de nascimento",
    "annexRef": "Section V, Part I, item 4"
  },
  {
    "fieldPt": "Número de identificação individual",
    "fr": null,
    "en": "Individual identification number",
    "pt": "Número de identificação individual",
    "annexRef": "Section V, Part I, item 5.1"
  },
  {
    "fieldPt": "Número único vitalício (UELN)",
    "fr": null,
    "en": "Unique Life Number",
    "pt": "Número único vitalício",
    "annexRef": "Section V, Part I, item 5.2"
  },
  {
    "fieldPt": "Número no livro genealógico",
    "fr": null,
    "en": "Breeding book number",
    "pt": "Número no livro genealógico",
    "annexRef": "Section V, Part I, item 6"
  },
  {
    "fieldPt": "Identificação do animal",
    "fr": null,
    "en": "Identification of animal",
    "pt": "Identificação do animal",
    "annexRef": "Section V, Part I, item 7"
  },
  {
    "fieldPt": "Código do transpondedor",
    "fr": null,
    "en": "Transponder code",
    "pt": "Código do transpondedor",
    "annexRef": "Section V, Part I, item 7.1"
  },
  {
    "fieldPt": "Sistema de leitura",
    "fr": null,
    "en": "Reading system (if not ISO 11784)",
    "pt": "Sistema de leitura (se não for ISO 11784)",
    "annexRef": "Section V, Part I, item 7.1"
  },
  {
    "fieldPt": "Código de barras",
    "fr": null,
    "en": "Bar-Code",
    "pt": "Código de barras",
    "annexRef": "Section V, Part I, item 7.1"
  },
  {
    "fieldPt": "Método alternativo de verificação",
    "fr": null,
    "en": "Alternative method for identity verification",
    "pt": "Método alternativo para verificação da identidade",
    "annexRef": "Section V, Part I, item 7.2"
  },
  {
    "fieldPt": "Data de nascimento",
    "fr": null,
    "en": "Date of birth of animal (use format dd/mm/yyyy)",
    "pt": "Data de nascimento do animal (utilizar o formato dd/mm/aaaa)",
    "annexRef": "Section V, Part I, item 8"
  },
  {
    "fieldPt": "País de nascimento",
    "fr": null,
    "en": "Country of birth of animal",
    "pt": "País de nascimento do animal",
    "annexRef": "Section V, Part I, item 9"
  },
  {
    "fieldPt": "Criador",
    "fr": null,
    "en": "Name, address and email address of breeder",
    "pt": "Nome, endereço e correio eletrónico do criador",
    "annexRef": "Section V, Part I, item 10"
  },
  {
    "fieldPt": "Genealogia",
    "fr": null,
    "en": "Pedigree",
    "pt": "Genealogia",
    "annexRef": "Section V, Part I, item 11"
  },
  {
    "fieldPt": "Pai",
    "fr": null,
    "en": "Sire — Breeding book number and section",
    "pt": "Pai — Número e secção no livro genealógico",
    "annexRef": "Section V, Part I, item 11.1"
  },
  {
    "fieldPt": "Mãe",
    "fr": null,
    "en": "Dam — Breeding book number and section",
    "pt": "Mãe — Número e secção no livro genealógico",
    "annexRef": "Section V, Part I, item 11.2"
  }
];
