import client from "./index";

export interface HistoriqueSummary {
  total_donations: number;
  total_visits: number;
  total_consults: number;
  total_clicks: number;
}

export interface HistoriqueAction {
  event: string;
  date: string;
  meta: Record<string, unknown>;
}

export interface AssocStat {
  association_id?: number;
  association_name: string;
  count: number;
  amount: number;
}

export interface DashboardStat {
  domain?: string;
  territory?: string;
  label?: string;
  count: number;
}

export interface DashboardData {
  total_amount: number;
  total_events?: number;
  association_stats: AssocStat[];
  domain_stats: { domain: string; count: number }[];
  territory_stats: { territory: string; count: number }[];
  recu_stats: { label: string; count: number }[];
  period_stats: { day: string | null; count: number }[];
}

export const getHistoriqueSummary = async (): Promise<HistoriqueSummary> => {
  const res = await client.get("/api/historique/summary/");
  return res.data as HistoriqueSummary;
};

export const getHistoriqueRecentActions = async (): Promise<HistoriqueAction[]> => {
  const res = await client.get("/api/historique/recent-actions/");
  return Array.isArray(res.data?.recent_actions) ? res.data.recent_actions : [];
};

export const getHistoriqueDashboard = async (params?: Record<string, string | null>): Promise<DashboardData> => {
  const res = await client.get("/api/historique/dashboard/", { params });
  const data = res.data;
  if (
    data &&
    typeof data === "object" &&
    (Array.isArray((data as DashboardData).association_stats) || Array.isArray((data as DashboardData).domain_stats))
  ) {
    return data as DashboardData;
  }
  throw new Error("getHistoriqueDashboard: JSON response missing expected dashboard fields.");
};

export const getHistoriqueAdminDashboard = async (
  params?: Record<string, string | null>,
): Promise<DashboardData> => {
  // Fetch the admin dashboard HTML and parse required stats.
  const res = await client.get("/admin/historique/clictracking/dashboard/", { params, responseType: 'text' });

export const getHistoriqueAdminDashboard = async (
  params?: Record<string, string | null>,
): Promise<DashboardData> => {
  // Fetch the admin dashboard HTML and parse required stats.
  const res = await client.get("/admin/historique/clictracking/dashboard/", { params, responseType: 'text' });
  const html = res.data as string;

  // Parse HTML
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  const findHeading = (tag: string, text: string) => {
    const els = Array.from(doc.querySelectorAll(tag));
    return els.find((el) => el.textContent?.trim().startsWith(text)) as HTMLElement | undefined;
  };

  const parseNumber = (s: string | null) => {
    if (!s) return 0;
    const m = s.replace(/\u00A0/g, ' ').match(/-?\d+[\d\s]*/);
    if (!m) return 0;
    return parseInt(m[0].replace(/\s+/g, ''), 10);
  };

  // total events
  const totalEl = findHeading('h2', "Total d’intentions") || findHeading('h2', 'Total d\u2019intentions');
  let total_events = 0;
  if (totalEl && totalEl.nextElementSibling) {
    total_events = parseNumber(totalEl.nextElementSibling.textContent || '0');
  }

  // total amount
  const amountEl = findHeading('h2', 'Montant total');
  let total_amount = 0;
  if (amountEl && amountEl.nextElementSibling) {
    total_amount = parseNumber(amountEl.nextElementSibling.textContent || '0');
  }

  // period stats
  const periodEl = findHeading('h2', 'Par période');
  const period_stats: any[] = [];
  if (periodEl) {
    const container = periodEl.nextElementSibling as HTMLElement | null;
    if (container) {
      const childRows = Array.from(container.children).filter((c) => c.children.length >= 3);
      childRows.forEach((r: Element) => {
        const parts = Array.from(r.children).map((c) => (c.textContent || '').trim());
        const day = parts[0] || '';
        const count = parseNumber(parts[parts.length - 1] || '0');
        period_stats.push({ day, count });
      });
    }
  }

  // association stats
  const assocEl = findHeading('h3', 'Par association') || findHeading('h3', 'Par association');
  const association_stats: any[] = [];
  if (assocEl) {
    const container = assocEl.nextElementSibling as HTMLElement | null;
    const grid = container?.querySelector('div');
    if (grid) {
      const rows = Array.from(grid.querySelectorAll('div')).filter((d) => d.children.length >= 3);
      rows.forEach((r) => {
        const cols = Array.from(r.children).map(c => (c.textContent || '').trim());
        if (cols.length >= 3) {
          const name = cols[0];
          const count = parseNumber(cols[1]);
          const amount = parseNumber(cols[2]);
          association_stats.push({ association_name: name, count, amount });
        }
      });
    }
  }

  // domain stats
  const domainEl = findHeading('h3', 'Par domaine');
  const domain_stats: any[] = [];
  if (domainEl) {
    const container = domainEl.nextElementSibling as HTMLElement | null;
    if (container) {
      const rows = Array.from(container.querySelectorAll('div')).filter((d) => d.children.length >= 2);
      rows.forEach((r) => {
        const cols = Array.from(r.children).map(c => (c.textContent || '').trim());
        if (cols.length >= 2) {
          const name = cols[0];
          const count = parseNumber(cols[1]);
          domain_stats.push({ domain: name, count });
        }
      });
    }
  }

  // territory stats
  const territoryEl = findHeading('h3', 'Par territoire');
  const territory_stats: any[] = [];
  if (territoryEl) {
    const container = territoryEl.nextElementSibling as HTMLElement | null;
    if (container) {
      const rows = Array.from(container.querySelectorAll('div')).filter((d) => d.children.length >= 2);
      rows.forEach((r) => {
        const cols = Array.from(r.children).map(c => (c.textContent || '').trim());
        if (cols.length >= 2) {
          const name = cols[0];
          const count = parseNumber(cols[1]);
          territory_stats.push({ territory: name, count });
        }
      });
    }
  }

  // recu stats
  const recuEl = findHeading('h3', 'Reçu fiscal');
  const recu_stats: any[] = [];
  if (recuEl) {
    const container = recuEl.nextElementSibling as HTMLElement | null;
    if (container) {
      const rows = Array.from(container.querySelectorAll('div')).filter((d) => d.children.length >= 2);
      rows.forEach((r) => {
        const cols = Array.from(r.children).map(c => (c.textContent || '').trim());
        if (cols.length >= 2) {
          const label = cols[0];
          const count = parseNumber(cols[1]);
          recu_stats.push({ label, count });
        }
      });
    }
  }

  return {
    total_events,
    total_amount,
    period_stats,
    association_stats,
    domain_stats,
    territory_stats,
    recu_stats,
  };
};
