import { useState, useEffect } from "react";
import client from '../api/index';

interface MetalRates {
  gold: number | null;
  silver: number | null;
  loading: boolean;
  error: string | null;
}

export function useMetalRates() {
  const [data, setData] = useState<MetalRates>({
    gold: null,
    silver: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    async function fetchRates() {
      try {
        const res = await client.get('api/zakat/rates/');

        setData({
          gold: res.data.gold,
          silver: res.data.silver,
          loading: false,
          error: null,
        });
      } catch (err) {
        console.error("Erreur React:", err);
        setData((prev) => ({ ...prev, loading: false, error: "Impossible de charger les taux" }));
      }
    }

    fetchRates();
  }, []);

  return data;
}