import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import {
  getHistoriqueSummary,
  getHistoriqueRecentActions,
  getHistoriqueDashboard,
} from "../api/historique";
import type { HistoriqueAction } from "../api/historique";

// ─── Types ────────────────────────────────────────────────────────────────────

type AssocStat = {
  association_id: number;
  association_name: string;
  count: number;
  amount: number;
};

type DashboardData = {
  total_amount: number;
  total_donations?: number;
  total_intentions?: number;
  association_stats: AssocStat[];
  domain_stats: { domain: string; count: number }[];
  territory_stats: { territory: string; count: number }[];
  recu_stats: { label: string; count: number }[];
  period_stats: { day: string | null; count: number }[];
};

type FilterParams = Record<string, string | null>;

// ─── Sub-components ───────────────────────────────────────────────────────────

function ProgressBar({
  label,
  count,
  max,
  extra,
}: {
  label: string;
  count: number;
  max: number;
  extra?: React.ReactNode;
}) {
  const pct = max > 0 ? Math.round((count / max) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <span
        className="text-sm text-[#36394E] truncate"
        style={{ minWidth: 120, maxWidth: 160 }}
        title={label}
      >
        {label}
      </span>
      <div className="flex-1 h-2 rounded-full bg-[#E5F7F2] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#0DA781] transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-sm font-semibold text-[#0DA781] min-w-[1.5rem] text-right">
        {count}
      </span>
      {extra}
    </div>
  );
}

function StatCard({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string | number;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 border border-gray-100">
      <p className="text-sm text-[#6B7280]">{label}</p>
      <p
        className={`mt-3 text-3xl font-bold ${
          accent ? "text-[#0DA781]" : "text-[#0B8964]"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl bg-white border border-gray-100 p-6">
      <h3 className="text-base font-semibold text-[#36394E] mb-4">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AdminDashboardPage() {
  const [summary, setSummary] = useState({
    total_donations: 0,
    total_visits: 0,
    total_consults: 0,
    total_clicks: 0,
  });
  const [recentActions, setRecentActions] = useState<HistoriqueAction[]>([]);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);

  // Filter state
  const [assocFilter, setAssocFilter] = useState("");
  const [domainFilter, setDomainFilter] = useState("");
  const [territoryFilter, setTerritoryFilter] = useState("");
  const [recuFilter, setRecuFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboard = useCallback(async (params?: FilterParams) => {
    try {
      const data = await getHistoriqueDashboard(params);
      setDashboardData(data ?? null);
    } catch (e) {
      console.error(e);
      setError("Impossible de charger les données du dashboard.");
    }
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const [summaryResult, actionsResult] = await Promise.all([
          getHistoriqueSummary(),
          getHistoriqueRecentActions(),
        ]);
        setSummary(summaryResult);
        setRecentActions(actionsResult);
        await fetchDashboard();
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les statistiques admin.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [fetchDashboard]);

  const handleFilter = () => {
    fetchDashboard({
      association_id: assocFilter || null,
      domain_id: domainFilter || null,
      territory_id: territoryFilter || null,
      recu: recuFilter || null,
      start_date: startDate || null,
      end_date: endDate || null,
    });
  };

  const handleReset = () => {
    setAssocFilter("");
    setDomainFilter("");
    setTerritoryFilter("");
    setRecuFilter("");
    setStartDate("");
    setEndDate("");
    fetchDashboard();
  };

  // Helpers for max values (progress bar scale)
  const maxOf = (arr: { count: number }[]) =>
    arr.length ? Math.max(...arr.map((d) => d.count)) : 1;

  const totalIntentions =
    dashboardData?.total_donations ?? dashboardData?.total_intentions ?? 0;

  return (
    <div className="min-h-screen bg-[#F5FBF9]">
      <Navbar />
      <main className="pt-24 px-4 md:px-8 lg:px-14">
        <div className="max-w-6xl mx-auto space-y-6 pb-16">

          {/* ── Header ── */}
          <div className="rounded-3xl bg-white shadow-sm border border-gray-100 p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#0DA781] mb-2">
                  Espace admin
                </p>
                <h1 className="text-2xl md:text-3xl font-bold text-[#36394E]">
                  Tableau de bord — intentions de don
                </h1>
                <p className="mt-2 text-sm text-[#4B5563] max-w-xl">
                  Suivez les clics vers les associations, dons simulés et visites en temps réel.
                </p>
              </div>
              <Link
                to="/admin/profil"
                className="inline-flex items-center justify-center rounded-full border border-[#0DA781] bg-[#ECFDF4] px-5 py-2.5 text-sm font-semibold text-[#0B8964] hover:bg-[#DBF5E9] transition"
              >
                Profil admin
              </Link>
            </div>
          </div>

          {/* ── KPI row (summary from API) ── */}
          <div className="grid gap-4 grid-cols-2 xl:grid-cols-4">
            <StatCard label="Intentions de don" value={summary.total_donations} />
            <StatCard label="Visites de sites" value={summary.total_visits} accent />
            <StatCard label="Consultations" value={summary.total_consults} />
            <StatCard label="Actions totales" value={summary.total_clicks} accent />
          </div>

          {/* ── Dashboard content ── */}
          {loading ? (
            <div className="rounded-3xl bg-white p-8 border border-gray-100 text-center text-[#36394E] text-sm">
              Chargement des statistiques…
            </div>
          ) : error ? (
            <div className="rounded-3xl bg-white p-8 border border-red-100 text-center text-red-600 text-sm">
              {error}
            </div>
          ) : (
            <>
              {/* ── Filters ── */}
              <div className="rounded-3xl bg-white border border-gray-100 p-6">
                <h2 className="text-base font-semibold text-[#36394E] mb-4">
                  Dashboard Associations
                </h2>

                <div className="grid gap-3 grid-cols-2 lg:grid-cols-4 mb-4">
                  {/* Association */}
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] uppercase tracking-wide mb-1">
                      Association
                    </label>
                    <select
                      value={assocFilter}
                      onChange={(e) => setAssocFilter(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm bg-white"
                    >
                      <option value="">Toutes</option>
                      {dashboardData?.association_stats.map((a) => (
                        <option key={a.association_id} value={String(a.association_id)}>
                          {a.association_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Domaine */}
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] uppercase tracking-wide mb-1">
                      Domaine
                    </label>
                    <select
                      value={domainFilter}
                      onChange={(e) => setDomainFilter(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm bg-white"
                    >
                      <option value="">Tous</option>
                      {dashboardData?.domain_stats.map((d) => (
                        <option key={d.domain} value={d.domain}>
                          {d.domain}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Territoire */}
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] uppercase tracking-wide mb-1">
                      Région / Territoire
                    </label>
                    <select
                      value={territoryFilter}
                      onChange={(e) => setTerritoryFilter(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm bg-white"
                    >
                      <option value="">Tous</option>
                      {dashboardData?.territory_stats.map((t) => (
                        <option key={t.territory} value={t.territory}>
                          {t.territory}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Reçu fiscal */}
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] uppercase tracking-wide mb-1">
                      Reçu fiscal
                    </label>
                    <select
                      value={recuFilter}
                      onChange={(e) => setRecuFilter(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm bg-white"
                    >
                      <option value="">Tous</option>
                      {dashboardData?.recu_stats.map((r) => (
                        <option key={r.label} value={r.label}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date range + actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <label className="text-sm text-[#374151]">Début</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm"
                  />
                  <label className="text-sm text-[#374151]">Fin</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm"
                  />
                  <button
                    onClick={handleFilter}
                    className="px-5 py-2 bg-[#0DA781] text-white rounded-full text-sm font-semibold hover:bg-[#0B8964] transition"
                  >
                    Filtrer
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 border border-gray-200 rounded-full text-sm text-[#6B7280] hover:bg-gray-50 transition"
                  >
                    Réinitialiser
                  </button>
                </div>
              </div>

              {/* ── Big KPIs from dashboard endpoint ── */}
              {dashboardData && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-3xl bg-white border border-gray-100 p-6">
                      <p className="text-sm text-[#6B7280]">Total d'intentions</p>
                      <p className="mt-3 text-4xl font-bold text-[#0B8964]">
                        {totalIntentions}
                      </p>
                    </div>
                    <div className="rounded-3xl bg-white border border-gray-100 p-6">
                      <p className="text-sm text-[#6B7280]">Montant total</p>
                      <p className="mt-3 text-4xl font-bold text-[#0DA781]">
                        {dashboardData.total_amount} €
                      </p>
                    </div>
                  </div>

                  {/* ── Par période ── */}
                  <Section title="Par période">
                    {dashboardData.period_stats.length > 0 ? (
                      (() => {
                        const max = maxOf(dashboardData.period_stats);
                        return dashboardData.period_stats.map((p, i) => (
                          <ProgressBar
                            key={i}
                            label={
                              p.day
                                ? new Date(p.day).toLocaleDateString("fr-FR", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                  })
                                : "—"
                            }
                            count={p.count}
                            max={max}
                          />
                        ));
                      })()
                    ) : (
                      <p className="text-sm text-[#6B7280]">Aucune donnée de période.</p>
                    )}
                  </Section>

                  {/* ── 4-col grid ── */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                    {/* Par association — spans 2 cols */}
                    <div className="md:col-span-2 rounded-3xl bg-white border border-gray-100 p-6">
                      <h3 className="text-base font-semibold text-[#36394E] mb-4">
                        Par association
                      </h3>
                      <div className="space-y-3">
                        {dashboardData.association_stats.length > 0 ? (
                          (() => {
                            const max = maxOf(dashboardData.association_stats);
                            return dashboardData.association_stats.map((a) => (
                              <ProgressBar
                                key={a.association_id}
                                label={a.association_name}
                                count={a.count}
                                max={max}
                                extra={
                                  <span className="text-xs text-[#0B8964] font-semibold min-w-[52px] text-right">
                                    {a.amount} €
                                  </span>
                                }
                              />
                            ));
                          })()
                        ) : (
                          <p className="text-sm text-[#6B7280]">Aucune association trackée.</p>
                        )}
                      </div>
                    </div>

                    {/* Par domaine */}
                    <div className="rounded-3xl bg-white border border-gray-100 p-6">
                      <h3 className="text-base font-semibold text-[#36394E] mb-4">
                        Par domaine
                      </h3>
                      <div className="space-y-3">
                        {dashboardData.domain_stats.length > 0 ? (
                          (() => {
                            const max = maxOf(dashboardData.domain_stats);
                            return dashboardData.domain_stats.map((d) => (
                              <ProgressBar
                                key={d.domain}
                                label={d.domain}
                                count={d.count}
                                max={max}
                              />
                            ));
                          })()
                        ) : (
                          <p className="text-sm text-[#6B7280]">—</p>
                        )}
                      </div>
                    </div>

                    {/* Par territoire */}
                    <div className="rounded-3xl bg-white border border-gray-100 p-6">
                      <h3 className="text-base font-semibold text-[#36394E] mb-4">
                        Par territoire
                      </h3>
                      <div className="space-y-3">
                        {dashboardData.territory_stats.length > 0 ? (
                          (() => {
                            const max = maxOf(dashboardData.territory_stats);
                            return dashboardData.territory_stats.map((t) => (
                              <ProgressBar
                                key={t.territory}
                                label={t.territory}
                                count={t.count}
                                max={max}
                              />
                            ));
                          })()
                        ) : (
                          <p className="text-sm text-[#6B7280]">—</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* ── Reçu fiscal ── */}
                  <Section title="Reçu fiscal">
                    {dashboardData.recu_stats.length > 0 ? (
                      (() => {
                        const max = maxOf(dashboardData.recu_stats);
                        return dashboardData.recu_stats.map((r) => (
                          <ProgressBar
                            key={r.label}
                            label={r.label}
                            count={r.count}
                            max={max}
                          />
                        ));
                      })()
                    ) : (
                      <p className="text-sm text-[#6B7280]">—</p>
                    )}
                  </Section>
                </>
              )}

              {/* ── Dernières actions ── */}
              <div className="rounded-3xl bg-white border border-gray-100 p-6">
                <h2 className="text-base font-semibold text-[#36394E] mb-4">
                  Dernières actions utilisateurs
                </h2>
                <div className="space-y-3">
                  {recentActions.length === 0 ? (
                    <p className="text-sm text-[#6B7280]">
                      Aucune action récente enregistrée.
                    </p>
                  ) : (
                    recentActions.map((action, index) => (
                      <div
                        key={`${action.event}-${index}`}
                        className="rounded-2xl border border-gray-100 bg-[#F9FFFB] p-4"
                      >
                        <p className="text-xs font-semibold text-[#0B8964] uppercase tracking-wide">
                          {action.event.replace(/_/g, " ")}
                        </p>
                        <p className="mt-1 text-xs text-[#6B7280]">
                          {new Date(action.date).toLocaleString("fr-FR", {
                            dateStyle: "short",
                            timeStyle: "short",
                          })}
                        </p>
                        <pre className="mt-3 overflow-x-auto text-xs text-[#374151] bg-white p-3 rounded-xl border border-gray-100">
                          {JSON.stringify(action.meta, null, 2)}
                        </pre>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
