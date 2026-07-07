import Newsletter from "../section/Newsletter";
import lphFallback from "../../assets/images/Huma_Blanc@300x-8.png";
import { useSiteConfig } from '../../hooks/useSiteConfig';

function Footer() {
  const { config } = useSiteConfig();

  return (
    <footer className="bg-[#36394E] text-white">
      <Newsletter />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8">
          <img
            src={config.footer_logo ?? lphFallback}
            alt={config.site_name}
            className="h-12 w-auto"
          />
        </div>

        <div className="border-t border-[rgba(224,224,224,0.2)] py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2 text-sm text-gray-400 leading-relaxed">
            <p>Besoin d’aide ?</p>
            <a href="/contacts" className="text-sm text-gray-300 hover:text-white transition-colors duration-300">
              Contactez-nous
            </a>
          </div>

          <div className="space-y-2 text-sm text-gray-400 leading-relaxed">
            <p>&copy; {config.site_name}</p>
            <p>W75124620467</p>
            <p>rue Saint-Jacques, 75005 Paris</p>
          </div>

          <a href="/mentions-legales" className="text-sm text-gray-400 hover:text-gray-200 transition-colors duration-300">
            Mentions légales
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
