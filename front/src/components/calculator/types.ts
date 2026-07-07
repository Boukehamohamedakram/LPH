export type CalendarType = "lunaire" | "solaire";
export type AnniversaryType = "known" | "ramadan" | "firstearning";
export type NisabType = "silver" | "gold";

export interface Assets {
  cash: number;
  gold: number;
  silver: number;
  investments: number;
  business: number;
  crypto: number;
}

export interface Debts {
  loans: number;
  mortgageBalance: number;
  otherDebts: number;
}

export interface ForeignCurrency {
  usd: number;
  gbp: number;
  other: number;
}

export interface GoldSilverReserves {
  goldGrams: number;
  silverGrams: number;
}