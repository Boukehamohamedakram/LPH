import lphFallback from '../../assets/images/HUma_Header.jpg';
import Button from '../ui/Button';
import { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { useSiteConfig } from '../../hooks/useSiteConfig';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const location = useLocation();
  const navigate = useNavigate();
  const { config } = useSiteConfig();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const links = [
    { name: "Qui sommes-nous", path: "/a-propos" },
    { name: "Associations partenaires", path: "/associations" },
    { name: "Calculateur de Zakat", path: "/calculateur-de-zakat" },
    { name: "Blog", path: "/blog" },
    { name: "Espace admin", path: "/admin/dashboard" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-[#36394E]">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 py-1.5">

        <div className="bg-white rounded-xl shadow-sm flex items-center justify-between px-3 lg:px-6 py-1.5 relative z-[110]">

          {/* Logo */}
          <Link to="/" className="flex items-center py-0.5">
            <img
              src={config.navbar_logo ?? lphFallback}
              alt={config.site_name}
              className="w-auto h-8 sm:h-10 lg:h-12 transition-all"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {links.map((link) => {
              const isActive =
                location.pathname === link.path ||
                (link.path === "/admin/dashboard" && location.pathname.startsWith("/admin"));
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[#0DA781]"
                      : "text-[#36394E] hover:text-[#0DA781]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Desktop Button */}
            <div className="hidden lg:block">
              <Button
                variant="secondaryGreen"
                onClick={() => navigate("/contacts")}
                className="py-1.5 px-3 text-sm"
              >
                Contactez-nous
              </Button>
            </div>

            {/* Mobile Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-1.5 text-[#36394E] hover:bg-gray-100 rounded-md"
            >
              {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t transition-all duration-300 ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="px-5 py-6 flex flex-col gap-4">
          {links.map((link) => {
            const isActive =
              location.pathname === link.path ||
              (link.path === "/admin/dashboard" && location.pathname.startsWith("/admin"));
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`text-base font-semibold ${
                  isActive ? "text-[#0DA781]" : "text-[#36394E]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          <Button
            variant="secondaryGreen"
            className="w-full py-2 text-sm mt-2"
            onClick={() => navigate("/contacts")}
          >
            Contactez-nous
          </Button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;