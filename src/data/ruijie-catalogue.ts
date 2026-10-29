export type RuijieRow = {
  model: string;
  slug: string;
  name: string;
  category: string;
  overview: string;
  specs: { label: string; value: string }[];
  inBox: string[];
  warning?: string;
  image?: string;
};

export const ruijieRows: RuijieRow[] = [];