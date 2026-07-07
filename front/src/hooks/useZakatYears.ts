import { useState, useEffect } from "react";
import client from '../api/index';

export interface ZakatYear {
  label: string;
  tag?: string;
  start: string;
  end: string;
}

interface ZakatYearsState {
  years: ZakatYear[];
  loading: boolean;
  error: string | null;
}

function parseDate(str: string): Date {
  const [day, month, year] = str.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function tagYears(years: ZakatYear[]): ZakatYear[] {
  if (years.length === 0) return years;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const currentIndex = years.findIndex((y) => {
    const start = parseDate(y.start);
    const end = parseDate(y.end);
    return today >= start && today <= end;
  });

  const indexToTag = currentIndex !== -1 ? currentIndex : 0;
  const tagLabel = currentIndex !== -1 ? "Année en cours" : "Dernière année";

  return years.map((y, i) => ({
    ...y,
    tag: i === indexToTag ? tagLabel : undefined,
  }));
}

export function useZakatYears() {
  const [data, setData] = useState<ZakatYearsState>({
    years: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    async function fetchYears() {
      try {
        const res = await client.get('api/zakat/ramadan-years/');

        const raw: ZakatYear[] = Array.isArray(res.data) ? res.data : [];

        setData({
          years: tagYears(raw),
          loading: false,
          error: null,
        });
      } catch (err) {
        console.error("Erreur fetch zakat years:", err);
        setData((prev) => ({
          ...prev,
          loading: false,
          error: "Impossible de charger les années de Zakat",
        }));
      }
    }

    fetchYears();
  }, []);

  return data;
}