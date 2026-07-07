import { useState, useEffect } from 'react';
import client from '../api/index';
import { type MediaField } from './useAboutContent';

export interface ZakatContent {
  // Formule
  formule_title:    string;
  formule_subtitle: string;
  // Conditions
  conditions_title:    string;
  conditions_subtitle: string;
  condition1_title: string; condition1_desc: string; condition1_icon: string;
  condition2_title: string; condition2_desc: string; condition2_icon: string;
  condition3_title: string; condition3_desc: string; condition3_icon: string;
  // Nissab
  nissab_description: string;
  nissab_image: string | null;
  // Hawl
  hawl_description: string;
  hawl_image: string | null;
  // WhyLabelisees
  why_title:     string;
  why_subtitle:  string;
  why_box_title: string;
  why_box_text:  string;
  why_btn_label: string;
  why_btn_url:   string;
  why_card1_title: string; why_card1_desc: string; why_card1_icon: string;
  why_card2_title: string; why_card2_desc: string; why_card2_icon: string;
  why_card3_title: string; why_card3_desc: string; why_card3_icon: string;
  why_label_title: string;
  why_label_text:  string;
  why_label_media: MediaField;
  why_label_card1_title: string; why_label_card1_desc: string; why_label_card1_icon: string;
  why_label_card2_title: string; why_label_card2_desc: string; why_label_card2_icon: string;
  why_label_card3_title: string; why_label_card3_desc: string; why_label_card3_icon: string;
  why_label_card4_title: string; why_label_card4_desc: string; why_label_card4_icon: string;
  // FAQ
  faq_title:    string;
  faq_subtitle: string;
}

export function useZakatContent() {
  const [content, setContent] = useState<ZakatContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .get<ZakatContent>('api/content/zakat/')
      .then((res) => { setContent(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return { content, loading };
}