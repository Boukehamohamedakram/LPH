import { useState, useEffect } from "react";
import client from '../api/index';

export interface SiteConfig {
  site_name:   string;
  favicon:     string | null;
  navbar_logo: string | null;
  footer_logo: string | null;
}

const DEFAULT: SiteConfig = {
  site_name:   "La plateforme de l'humanitaire",
  favicon:     "/vite.svg",
  navbar_logo: null,
  footer_logo: null,
};

export function useSiteConfig() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchConfig() {
      try {
        const res = await client.get('api/content/site-config/');
        setConfig({ ...DEFAULT, ...res.data });
      } catch (err) {
        console.error("Erreur config site:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchConfig();
  }, []);

  return { config, loading };
}