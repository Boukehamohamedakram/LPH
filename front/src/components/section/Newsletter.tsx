import { useState } from "react";
import Button from "../ui/Button.tsx";
import Envelope from "../../assets/icons/envelope.svg";
import client from "../../api/index.ts"

type Status = "idle" | "loading" | "success" | "error";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [consentTouched, setConsentTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setConsentTouched(true);
    if (!consent) return;

    setStatus("loading");
    setErrorMsg(null);

    try {
      await client.post("api/contact/subscribe-newsletter/", { email });
      setStatus("success");
      setEmail("");
    } catch (err: unknown) {
      const axiosError = err as { response?: { data?: { detail?: string } } };
      const message = axiosError.response?.data?.detail ?? "Une erreur est survenue.";
      setErrorMsg(message);
      setStatus("error");
    }
  };

  return (
    <section className="bg-[#36394E] pt-6 md:pt-16">
      <div className="max-w-3xl mx-auto px-4 flex flex-col items-center text-center">

        <div className="bg-white rounded-full p-3 mb-4">
          <img src={Envelope} alt="Newsletter" className="h-6 w-6" />
        </div>

        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
          📩 Restez informés avec notre newsletter !
        </h2>

        <p className="text-gray-300 mb-6 text-sm md:text-base max-w-2xl leading-relaxed">
          <strong>Inscrivez-vous à notre newsletter et découvrez comment, ensemble, nous renforçons l’impact des initiatives associatives.</strong>
        </p>

        <form onSubmit={handleSubscribe} className="flex flex-col w-full max-w-xl gap-4">
          <div className="flex flex-col sm:flex-row gap-2 w-full">
            <input
              type="email"
              placeholder="Votre email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={status === "loading"}
              className="flex-1 bg-white px-4 py-3 rounded-md text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-60"
            />
            <Button variant="primary" type="submit" className="px-6 py-3 text-sm" disabled={status === "loading"}>
              {status === "loading" ? "…" : "S'inscrire"}
            </Button>
          </div>

          <div className="text-left text-sm text-gray-200 space-y-3">
            <p>Ce que vous trouverez dans nos emails :</p>
            <ul className="space-y-2">
              <li>🌍 <strong>Histoires inspirantes</strong> : Découvrez des projets concrets qui transforment des vies.</li>
              <li>🤝 <strong>Offres d’emploi</strong> : Recevez les offres de nos associations partenaires.</li>
              <li>📚 <strong>Ressources utiles</strong> : Accédez à des guides, des conseils et des outils pour maximiser votre impact.</li>
              <li>🗓️ <strong>Événements à ne pas manquer</strong> : Invitations à des webinaires, conférences et rencontres.</li>
            </ul>
            <p>Recevez des mails qui comptent et contribuez à faire avancer les choses dans la bonne direction !</p>
          </div>

          <label className="flex items-start gap-2.5 cursor-pointer text-left text-xs text-gray-400">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => { setConsent(e.target.checked); setConsentTouched(true); }}
              className="mt-1 h-4 w-4 flex-shrink-0 accent-[#0DA781] cursor-pointer"
            />
            <span>
              J'accepte d'être contacté par la plateforme de l'Humanitaire afin de rester informé de ses actualités tout en sachant que j'aurai la possibilité de me désinscrire simplement à tout instant.
            </span>
          </label>

          {consentTouched && !consent && (
            <p className="text-red-400 text-xs text-left">Vous devez accepter pour vous inscrire.</p>
          )}

          {status === "success" && (
            <p className="text-green-400 font-medium text-sm">Vous êtes bien inscrit à la newsletter !</p>
          )}

          {status === "error" && (
            <p className="text-red-400 text-xs text-left">{errorMsg}</p>
          )}
        </form>
      </div>
    </section>
  );
}
