// Formatadores pt-BR. Dinheiro usa a moeda do CLIENTE; nunca somar moedas diferentes.
const nf = (opts?: Intl.NumberFormatOptions) => new Intl.NumberFormat("pt-BR", opts);

export const fmtMoney = (v: number, currency: string) =>
  nf({ style: "currency", currency }).format(v); // R$ 1.234,56 · US$ 1.234,56
export const fmtPct = (v: number) =>
  nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v) + "%";
export const fmtRoas = (v: number) =>
  nf({ minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(v) + "x";
export const fmtCompact = (v: number) =>
  nf({ notation: "compact", maximumFractionDigits: 1 }).format(v); // 1,2 mi
export const fmtInt = (v: number) => nf().format(v);
