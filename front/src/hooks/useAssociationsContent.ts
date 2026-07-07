import { useState, useEffect } from 'react';
import client from '../api/index';

export interface notGaranteedItem {
  label: string;
}

export interface AssociationsContent {
  header_title:    string;
  header_subtitle: string;

  cards_title:    string;
  cards_subtitle: string;
  card1_title:    string; card1_desc: string; card1_icon: string;
  card2_title:    string; card2_desc: string; card2_icon: string;
  card3_title:    string; card3_desc: string; card3_icon: string;

  not_guaranteed_title: string;
  not_guaranteed_items: notGaranteedItem[];

  partners_label: string;
  partners_title: string;
  partners_btn:   string;

  faq_title:    string;
  faq_subtitle: string;
}

export function useAssociationsContent() {
  const [content, setContent] = useState<AssociationsContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .get<AssociationsContent>('api/content/associations/')
      .then((res) => { setContent(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return { content, loading };
}