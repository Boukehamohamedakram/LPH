import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/section/Hero";
import Mission from "../components/section/Mission";
import Partenaires from "../components/section/Partenaires";
import Calculateur from "../components/section/Calculateur";
import Labelisees from "../components/section/Labelisees";
import Blog from "../components/section/Blog";
import { useLandingContent } from "../hooks/useLandingContent";
import Loader from "../components/ui/Loader";

function LandingPage() {
  const { content, loading } = useLandingContent();

  if (loading || !content) return (
    <Loader/>
  );

  return (
    <div>
      <Navbar />
      <Hero        content={content} />
      <Mission     content={content} />
      <Partenaires content={content} />
      <Calculateur content={content} />
      <Labelisees  content={content} />
      <Blog />
      <Footer />
    </div>
  );
}

export default LandingPage;