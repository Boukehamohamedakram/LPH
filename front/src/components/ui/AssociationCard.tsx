import { useState } from "react";
import MapPinIcon from '../../assets/icons/mappin.svg';
import CheckCircleIcon from '../../assets/icons/recufiscal.svg';
import HeadphonesIcon from '../../assets/icons/headphones.svg';
import CategoryIcon from './CategoryIcon';
import type { Association } from "../../types/association";
import Stat from "./Stat";
import Button from './Button';
import client from "../../api/index";

export default function AssociationCard({ asso }: { asso: Association }) {
  const [donationModalOpen, setDonationModalOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(10);
  const [customAmount, setCustomAmount] = useState<string>("");
  const amountOptions = [10, 20, 50, 100, 200, 500];
  const donationAmount = customAmount ? Number(customAmount) : selectedAmount;

  const openDonationModal = () => {
    setDonationModalOpen(true);
    setSelectedAmount(10);
    setCustomAmount("");
  };

  const closeDonationModal = () => {
    setDonationModalOpen(false);
  };

  const handleConfirmDonation = async () => {
    if (!donationAmount || !asso.site_url) return;

    try {
      await client.post("api/historique/je-donne-association/", {
        meta: {
          association_id: asso.id,
          association_name: asso.nom,
          association_domaine: asso.domaine_intervention.name,
          association_territoires: asso.territoires.map((territoire) => territoire.name),
          association_lieu: asso.lieu,
          association_site_url: asso.site_url,
          association_recu_fiscal: asso.recu_fiscal,
          amount: donationAmount,
        },
      });
    } catch (error) {
      console.error("Erreur de suivi de donation :", error);
    }

    window.location.href = asso.site_url;
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#0B8964]/20 transition-all mb-2 md:mb-4 shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 md:mx-10" >

      {/* ── Mobile ── */}
      <div className="flex flex-col md:hidden">

        {/* Image pleine largeur */}
        {asso.logo ? (
          <div className="relative w-full h-44 overflow-hidden bg-gray-50">
            <img
              src={asso.logo}
              alt="logo association"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        ) : (
          <div className="w-full h-44 bg-gradient-to-br from-[#E8F5F0] to-[#d1ede5] flex items-center justify-center">
            <span className="text-[#0B8964]/30 text-4xl font-bold">{asso.nom?.[0]}</span>
          </div>
        )}

        <div className="flex flex-col gap-3 p-4">

          {/* Titre */}
          <h3 className="text-base font-bold text-[#1a1f2e] leading-tight">{asso.nom}</h3>

          {/* Catégorie + lieu */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <CategoryIcon type={asso.domaine_intervention.name} />
            <span className="text-xs font-semibold text-[#0B8964]">{asso.domaine_intervention.name}</span>
            <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
            <img src={MapPinIcon} alt="" className="w-3 h-3 opacity-50" />
            <span className="text-xs text-[#6B7280]">{asso.lieu}</span>
          </div>

          {/* Badges reçu fiscal / découvrir */}
          {(asso.recu_fiscal || asso.discover_url) && (
            <div className="flex gap-2">
              {asso.recu_fiscal && (
                <div className="flex items-center gap-1.5 bg-[#F0FBF7] border border-[#0B8964]/15 px-2.5 py-1 rounded-full">
                  <img src={CheckCircleIcon} className="w-3.5 h-3.5" alt="Reçu fiscal" />
                  <span className="text-xs font-semibold text-[#0B8964]">Reçu fiscal</span>
                </div>
              )}
              {asso.discover_url && (
                <a
                  href={asso.discover_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="flex items-center gap-1.5 bg-[#F5F5F5] border border-gray-200 px-2.5 py-1 rounded-full hover:bg-[#F0FBF7] hover:border-[#0B8964]/20 transition-colors"
                >
                  <img src={HeadphonesIcon} className="w-3.5 h-3.5" alt="Audio" />
                  <span className="text-xs font-semibold text-[#6B7280]">Découvrir</span>
                </a>
              )}
            </div>
          )}

          {/* Séparateur */}
          <div className="h-px bg-gray-100" />

          {/* Description — largeur contrainte, texte complet */}
          <p className="text-xs text-[#6B7280] leading-relaxed max-w-[85%]">{asso.description}</p>

          {/* Tags */}
          <div className="flex gap-1.5 flex-wrap">
            {asso.territoires.slice(0, 3).map((tag, i) => (
              <span
                key={tag.id ?? i}
                className="text-xs rounded-full font-semibold px-2.5 py-0.5 text-[#36394E] bg-[#F5F5F5] border border-gray-200"
              >
                {tag.name}
              </span>
            ))}
          </div>

          {/* Bouton */}
          <div className="flex justify-end pt-1">
            <Button
              variant="card"
              onClick={openDonationModal}
              className="shrink-0 text-xs px-4 py-2"
            >
              Je donne
            </Button>
          </div>
        </div>
      </div>

      {/* ── Desktop ── */}
      <div className="hidden md:flex flex-row">
        <div className="flex flex-row gap-4 p-5 flex-1 min-w-0">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              src={asso.logo}
              alt="logo association"
              className="w-24 h-24 rounded-xl object-cover shadow-sm group-hover:shadow-md transition-shadow duration-300"
            />
          </div>

          {/* Contenu */}
          <div className="flex-1 min-w-0 flex flex-col gap-2">
            {/* Titre + badges */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-[#1a1f2e] leading-tight mb-1">{asso.nom}</h3>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <CategoryIcon type={asso.domaine_intervention.name} />
                  <span className="text-xs font-semibold text-[#0B8964]">{asso.domaine_intervention.name}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
                  <img src={MapPinIcon} alt="" className="w-3.5 h-3.5 opacity-50" />
                  <span className="text-xs text-[#6B7280]">{asso.lieu}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {asso.recu_fiscal && (
                  <div className="flex items-center gap-1 bg-[#F0FBF7] border border-[#0B8964]/15 px-2.5 py-1 rounded-full">
                    <img src={CheckCircleIcon} className="w-4 h-4" alt="Reçu fiscal" />
                    <span className="text-xs font-medium text-[#0B8964]">Reçu fiscal</span>
                  </div>
                )}
                {asso.discover_url && (
                  <a
                    href={asso.discover_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="flex items-center gap-1 bg-[#F5F5F5] border border-gray-200 px-2.5 py-1 rounded-full hover:bg-[#F0FBF7] hover:border-[#0B8964]/20 transition-colors"
                  >
                    <img src={HeadphonesIcon} className="w-4 h-4" alt="Audio" />
                    <span className="text-xs font-medium text-[#6B7280]">Découvrir</span>
                  </a>
                )}
              </div>
            </div>

            {/* Description — texte complet, largeur contrainte */}
            <p className="text-xs text-[#6B7280] leading-relaxed max-w-[75%]">{asso.description}</p>

            {/* Stats + tags + bouton */}
            <div className="flex items-end justify-between gap-3 mt-auto pt-1">
              <div className="flex items-center gap-5">
                <Stat number={asso.fondee} label="Fondée en" size="xs" labelSize='xs'/>
                <div className="w-px h-8 bg-gray-100" />
                <Stat number={asso.pays_intervention} label="Pays" size="xs" labelSize='xs' />
                <div className="w-px h-8 bg-gray-100" />
                <Stat number={asso.partenaire_depuis} label="Partenaire depuis" size="xs" labelSize='xs' />
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="flex gap-1.5 flex-wrap justify-end">
                  {asso.territoires.slice(0, 3).map((tag, i) => (
                    <span
                      key={tag.id ?? i}
                      className="text-xs rounded-full font-semibold px-2.5 py-0.5 text-[#36394E] bg-[#F5F5F5] border border-gray-200"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
                <Button
                  variant="card"
                  onClick={openDonationModal}
                  className="px-4 py-1 text-xs whitespace-nowrap"
                >
                  Je donne
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {donationModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/40">
          <div className="absolute inset-0" onClick={closeDonationModal} />
          <div className="relative z-10 w-full max-w-xl rounded-[28px] bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0DA781]">Je donne</p>
                <h3 className="mt-2 text-xl font-bold text-[#1f2937]">{asso.nom}</h3>
              </div>
              <button
                type="button"
                onClick={closeDonationModal}
                className="h-10 w-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                aria-label="Fermer"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-5">
              <p className="text-sm text-[#374151] leading-relaxed">
                Choisissez le montant que vous souhaitez donner. Une fois validé, vous serez redirigé vers le site de l’association.
              </p>
              <div className="grid grid-cols-3 gap-3">
                {amountOptions.map(amount => {
                  const selected = selectedAmount === amount && !customAmount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(amount);
                        setCustomAmount("");
                      }}
                      className={`rounded-3xl border px-3 py-3 text-sm font-semibold transition ${selected ? "border-[#0DA781] bg-[#ECFDF4] text-[#0B8964]" : "border-gray-200 bg-white text-[#374151] hover:border-[#0DA781]/60 hover:bg-[#F5FAF7]"}`}
                    >
                      {amount} €
                    </button>
                  );
                })}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Autre montant</label>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={customAmount}
                  onChange={e => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  placeholder="Autre montant en euros"
                  className="w-full rounded-3xl border border-gray-200 px-4 py-3 text-sm text-[#374151] outline-none focus:border-[#0DA781] focus:ring-2 focus:ring-[#0DA781]/20"
                />
              </div>
              <div className="rounded-3xl bg-[#F5FBEF] border border-[#D7F5D7] p-4 text-sm text-[#164E2E]">
                <p className="font-semibold">Montant sélectionné</p>
                <p className="mt-1 text-lg font-bold">{donationAmount ? `${donationAmount.toLocaleString('fr-FR')} €` : "Aucun montant sélectionné"}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={closeDonationModal}
                  className="w-full sm:w-auto rounded-3xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDonation}
                  disabled={!donationAmount}
                  className="w-full sm:w-auto rounded-3xl bg-[#0DA781] px-5 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Je donne
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}