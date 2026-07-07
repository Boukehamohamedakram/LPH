import { useState, useEffect } from 'react';
import client from '../api/index';

export interface CalendarContent {
  calendar_page_title:    string;
  calendar_page_subtitle: string;

  calendar_infobox_title: string;
  calendar_infobox_body:  string;

  calendar_lunar_title:    string;
  calendar_lunar_subtitle: string;

  calendar_solar_title:    string;
  calendar_solar_subtitle: string;
}

export function useCalendarContent() {
  const [content, setContent] = useState<CalendarContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await client.get<CalendarContent>('api/content/calendar/');
        setContent(res.data);
      } catch (err) {
        console.error("Erreur CalendarContent:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  return { content, loading };
}

export interface DateContent {
  date_page_title:    string;
  date_page_subtitle: string;

  date_infobox_title: string;
  date_infobox_body:  string;

  date_known_date_title:    string;
  date_known_date_subtitle: string;

  date_ramadan_title:    string;
  date_ramadan_subtitle: string;
}

export function useDateContent() {
  const [content, setContent] = useState<DateContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await client.get<DateContent>('api/content/date/');
        setContent(res.data);
      } catch (err) {
        console.error("Erreur DateContent:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  return { content, loading };
}