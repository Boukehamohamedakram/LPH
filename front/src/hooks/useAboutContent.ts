import { useState, useEffect } from 'react';
import client from '../api/index';

export type MediaType = 'image' | 'video';

export interface MediaField {
  type:      MediaType;
  image:     string | null;
  video_url: string | null;
}

export interface AboutContent {
  header_title:    string;
  header_subtitle: string;

  section_1_label: string;
  section_1_title: string;
  section_1_text:  string;
  section_1_media: MediaField;

  cards_title:    string;
  cards_subtitle: string;
  card1_title:    string;
  card1_desc:     string;
  card1_icon:     string;
  card2_title:    string;
  card2_desc:     string;
  card2_icon:     string;
  card3_title:    string;
  card3_desc:     string;
  card3_icon:     string;

  section_2_label: string;
  section_2_title: string;
  section_2_text:  string;
  section_2_media: MediaField;
}

export function useAboutContent() {
  const [content, setContent] = useState<AboutContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    client
      .get<AboutContent>('api/content/about/')
      .then((res) => { setContent(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return { content, loading };
}