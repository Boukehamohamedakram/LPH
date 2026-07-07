import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Header from "../components/section/Header";
import Button from "../components/ui/Button";
import client from "../api/index"

interface FormFields {
  nom: string;
  email: string;
  telephone: string;
  sujet: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormFields, string>>;

function validate(form: FormFields): FormErrors {
  const errors: FormErrors = {};
  if (!form.nom.trim()) errors.nom = "Le nom est requis.";
  if (!form.email.trim()) {
    errors.email = "L'adresse email est requise.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "L'adresse email n'est pas valide.";
  }
  if (form.telephone && !/^[+\d\s\-().]{7,20}$/.test(form.telephone)) {
    errors.telephone = "Le numéro de téléphone n'est pas valide.";
  }
  if (!form.sujet.trim()) errors.sujet = "Le sujet est requis.";
  if (!form.message.trim()) {
    errors.message = "Le message est requis.";
  } else if (form.message.trim().length < 10) {
    errors.message = "Le message doit contenir au moins 10 caractères.";
  }
  if (!form.consent) errors.consent = "Vous devez accepter la politique de confidentialité.";
  return errors;
}

interface FieldProps {
  label: string;
  error?: string;
  touched?: boolean;
  children: React.ReactNode;
  required?: boolean;
}

function Field({ label, error, touched, children, required }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-[#0B8964] ml-0.5">*</span>}
      </label>
      {children}
      {touched && error && (
        <div className="flex items-center gap-1.5 mt-0.5">
          <svg className="w-3.5 h-3.5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="12" cy="12" r="10" strokeWidth={2} />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4M12 16h.01" />
          </svg>
          <p className="text-xs text-red-500">{error}</p>
        </div>
      )}
    </div>
  );
}

const inputClass = (error?: string, touched?: boolean) =>
  `w-full border rounded-lg px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 transition text-sm ${
    touched && error
      ? "border-red-300 focus:ring-red-200 bg-red-50"
      : "border-gray-200 focus:ring-[#0B8964]/20 focus:border-[#0B8964]"
  }`;

export default function Contact() {
  const [form, setForm] = useState<FormFields>({
    nom: "",
    email: "",
    telephone: "",
    sujet: "",
    message: "",
    consent: false,
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormFields, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ nom: true, email: true, telephone: true, sujet: true, message: true, consent: true });
    if (!isValid) return;

    setLoading(true);
    setServerError(null);

    try {
      const { consent: _, ...payload } = form;
      await client.post("api/contact/", payload);
      setSubmitted(true);
    } catch (err: unknown) {
      const axiosError = err as { response?: { data?: { detail?: string } } };
      const message = axiosError.response?.data?.detail ?? "Une erreur est survenue.";
      setServerError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen section-soft-bg">
      <Navbar />
      <Header title="Contactez-nous" subtitle="" />

      <div className="my-16 max-w-2xl mx-auto px-6 py-14 bg-white rounded-2xl shadow-sm border border-gray-100">
        {submitted ? (
          <div className="text-center py-20 flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-[#F0FAF6] rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-[#0B8964]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#1a1f2e]">Message envoyé !</h2>
            <p className="text-gray-500">Nous vous répondrons dans les plus brefs délais.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            <Field label="Nom complet" error={errors.nom} touched={touched.nom} required>
              <input
                type="text"
                name="nom"
                value={form.nom}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Nom complet"
                className={inputClass(errors.nom, touched.nom)}
              />
            </Field>

            <Field label="Adresse email" error={errors.email} touched={touched.email} required>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="exemple@email.com"
                className={inputClass(errors.email, touched.email)}
              />
            </Field>

            <Field label="Numéro de téléphone" error={errors.telephone} touched={touched.telephone}>
              <input
                type="tel"
                name="telephone"
                value={form.telephone}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="+33 6 66 66 66 66"
                className={inputClass(errors.telephone, touched.telephone)}
              />
            </Field>

            <Field label="Sujet" error={errors.sujet} touched={touched.sujet} required>
              <input
                type="text"
                name="sujet"
                value={form.sujet}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Question sur la Zakat"
                className={inputClass(errors.sujet, touched.sujet)}
              />
            </Field>

            <Field label="Votre message" error={errors.message} touched={touched.message} required>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Écrivez votre message ici..."
                rows={5}
                className={`${inputClass(errors.message, touched.message)} resize-none`}
              />
              <p className="text-xs text-gray-400 text-right">{form.message.length} caractères</p>
            </Field>

            {/* Consentement RGPD */}
            <div className="flex flex-col gap-1">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#0B8964] cursor-pointer"
                />
                <span className="text-sm text-gray-600 leading-relaxed">
                  J'accepte que mes données soient utilisées pour traiter ma demande.
                </span>
              </label>
              {touched.consent && errors.consent && (
                <div className="flex items-center gap-1.5 mt-0.5 ml-6">
                  <svg className="w-3.5 h-3.5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <circle cx="12" cy="12" r="10" strokeWidth={2} />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4M12 16h.01" />
                  </svg>
                  <p className="text-xs text-red-500">{errors.consent}</p>
                </div>
              )}
            </div>

            {serverError && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <circle cx="12" cy="12" r="10" strokeWidth={2} />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4M12 16h.01" />
                </svg>
                <p className="text-sm text-red-600">{serverError}</p>
              </div>
            )}

            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "Envoi en cours…" : "Envoyer le message"}
            </Button>

          </form>
        )}
      </div>

      <Footer />
    </div>
  );
}