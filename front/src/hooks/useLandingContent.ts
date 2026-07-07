import { useState, useEffect } from 'react';
import client from '../api/index';
import { type MediaField } from './useAboutContent';

export interface StatItem {
  number: string;
  label:  string;
}

export interface CalculateurFeature {
  label: string;
}

export interface LandingContent {
  // Hero
  hero_title_1:       string;
  hero_title_2:       string;
  hero_subtitle:      string;
  hero_btn_primary:   string;
  hero_btn_secondary: string;
  hero_btn_primary_link:   string;
  hero_btn_secondary_link: string;
  // Mission
  mission_label:  string;
  mission_title:  string;
  mission_text:   string;
  mission_media:  MediaField;
  mission_stats:  StatItem[];
  // Partenaires
  partners_label:       string;
  partners_title:       string;
  partners_btn:         string;
  partners_box_title: string;
  partners_box_text:  string;
  partner1_title:       string; partner1_description: string;
  partner2_title:       string; partner2_description: string;
  partner3_title:       string; partner3_description: string;
  // Labélisées
  labelisees_label:  string;
  labelisees_title:  string;
  labelisees_text:   string;
  labelisees_media:  MediaField;
  labelisees_stats:  StatItem[];
  // Calculateur
  calculateur_title:    string;
  calculateur_subtitle: string;
  calculateur_btn:      string;
  calculateur_features: CalculateurFeature[];
}

export function useLandingContent() {
  const [content, setContent] = useState<LandingContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await client.get<LandingContent>('api/content/landing/');
        setContent(res.data);
      } catch (err) {
        console.error("Erreur LandingContent:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  return { content, loading };
}