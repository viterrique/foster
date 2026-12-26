export const documentCategories = [
  {
    id: "institutional",
    title: "Identificação e regularidade",
  },
  {
    id: "technical",
    title: "Responsabilidade técnica e bem-estar animal",
  },
  {
    id: "policies",
    title: "Políticas institucionais",
  },
  {
    id: "templates",
    title: "Modelos de documentos",
  },
] as const;

export type DocumentCategory = (typeof documentCategories)[number]["id"];

export type TransparencyDocument = {
  id: string;
  title: string;
  description?: string;
  category: DocumentCategory;
  file: `/documents/transparency/${DocumentCategory}/${string}.pdf`;
};

export const transparencyDocuments: readonly TransparencyDocument[] = [];

export const transparencyDocumentsEmptyState = {
  title: "Ainda não há documentos publicados.",
  description:
    "O Foster está em fase de implantação. À medida que nossa estrutura for formalizada, os documentos institucionais destinados à consulta pública serão disponibilizados neste espaço.",
} as const;
