import Navbar from "../components/layout/Navbar.tsx";
import Footer from "../components/layout/Footer.tsx";
import Button from "../components/ui/Button.tsx";
import { useNavigate } from "react-router";
function ErrorPage() {
  const navigate = useNavigate();
  return (
    <div>
    <Navbar />
    <div className="w-full mt-10 md:mt-18  py-8 md:py-16 px-4 sm:px-6 lg:px-10 ax-w-3xl mx-auto text-center flex flex-col items-center gap-6">
            <h2 className="text-3xl md:text-3xl md:text-left text-center font-bold text-[#36394E] leading-tight">
              Page introuvable
            </h2>
            <h3 className=" text-ml md:text-xl md:text-left text-center font-semibold bg-gradient-to-r from-[#0DA781] to-[#0B8964] bg-clip-text text-transparent ">
              La page que vous recherchez n'existe pas
            </h3>
            <Button variant="primary" onClick={()=>navigate("/")}>Retour à l'accueil</Button>
            <p className=" mt-6 text-[#36394E]">
              Si vous pensez qu'il s'agit d'une erreur, n'hésitez pas à <a href="/contacts" className="text-[#0DA781] hover:underline">nous contacter</a>.
            </p>
    </div>
    <Footer />
    </div>
     );
}
export default ErrorPage;