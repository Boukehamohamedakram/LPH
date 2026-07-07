import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function AdminProfilePage() {
  return (
    <div className="min-h-screen bg-[#F5FBF9]">
      <Navbar />
      <main className="pt-24 px-4 md:px-8 lg:px-14">
        <div className="max-w-4xl mx-auto space-y-8 pb-16">
          <div className="rounded-3xl bg-white shadow-sm border border-gray-100 p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[#0DA781] mb-3">Profil admin</p>
                <h1 className="text-3xl md:text-4xl font-bold text-[#36394E]">Votre compte</h1>
                <p className="mt-3 text-sm md:text-base text-[#4B5563] max-w-2xl">
                  Gérer les accès, consulter les liens utiles et suivre les actions les plus importantes.
                </p>
              </div>
              <Link
                to="/admin/dashboard"
                className="inline-flex items-center justify-center rounded-full border border-[#0DA781] bg-[#ECFDF4] px-5 py-3 text-sm font-semibold text-[#0B8964] transition hover:bg-[#DBF5E9]"
              >
                Retour au dashboard
              </Link>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-white shadow-sm border border-gray-100 p-8">
              <h2 className="text-xl font-semibold text-[#36394E] mb-4">Informations</h2>
              <div className="space-y-4 text-sm text-[#4B5563]">
                <div>
                  <p className="font-semibold text-[#1f2937]">Nom</p>
                  <p>Administrateur</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1f2937]">Email</p>
                  <p>admin@humanitaire.local</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1f2937]">Rôle</p>
                  <p>Gestionnaire de collecte et de suivi</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white shadow-sm border border-gray-100 p-8">
              <h2 className="text-xl font-semibold text-[#36394E] mb-4">Actions rapides</h2>
              <div className="space-y-4 text-sm text-[#4B5563]">
                <Link
                  to="/associations"
                  className="block rounded-2xl border border-[#0DA781] bg-[#F0FAF7] px-4 py-4 font-semibold text-[#0B8964] hover:bg-[#E2F5E9]"
                >
                  Gérer les associations partenaires
                </Link>
                <Link
                  to="/contacts"
                  className="block rounded-2xl border border-[#0DA781] bg-[#F0FAF7] px-4 py-4 font-semibold text-[#0B8964] hover:bg-[#E2F5E9]"
                >
                  Voir les messages reçus
                </Link>
                <a
                  href="/admin/"
                  className="block rounded-2xl border border-[#0DA781] bg-[#F0FAF7] px-4 py-4 font-semibold text-[#0B8964] hover:bg-[#E2F5E9]"
                >
                  Accéder à l’interface Django admin
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-semibold text-[#36394E] mb-4">Notes importantes</h2>
            <ul className="space-y-3 text-sm text-[#4B5563] list-disc list-inside">
              <li>Les pages d’administration métier sont disponibles ici côté React.</li>
              <li>Le backend Django gère les données et le suivi des actions.</li>
              <li>Utilisez le lien vers Django admin pour accéder aux modèles et rapports détaillés.</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
