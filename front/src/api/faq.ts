import type {FAQAssociation, FAQZakat} from "../types/faq";
import client from './index';

export const getFAQAssociations = async (): Promise<FAQAssociation[]> => {
  const res = await client.get(`api/faq/faq-associations/`);
  return res.data.sort((a: FAQAssociation, b: FAQAssociation) => a.order - b.order);
};

export const getFAQZakat = async (): Promise<FAQZakat[]> => {
  const res = await client.get(`api/faq/faq-zakat/`);
  return res.data.sort((a: FAQZakat, b: FAQZakat) => a.order - b.order);
};

