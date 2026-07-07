import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import AssociationsPage from "./pages/AssociationsPage";
import CalculatorPage from "./pages/CalculatorPage";
import BlogPage from "./pages/BlogPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminProfilePage from "./pages/AdminProfilePage";
import ScrollToTop from "./components/ScrollToTop"; 
import PostPage from "./pages/PostPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ErrorPage from "./pages/ErrorPage";
import LegalPage from "./pages/LegalPage";
import { useSiteConfig } from "./hooks/useSiteConfig";

function App() {
  const { config } = useSiteConfig();

  useEffect(() => {
    document.title = config.site_name;

    if (config.favicon) {
      const link =
        (document.querySelector("link[rel~='icon']") as HTMLLinkElement) ??
        document.createElement("link");
      link.rel  = "icon";
      link.href = config.favicon;
      document.head.appendChild(link);
    }
  }, [config]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/a-propos" element={<AboutPage />} />
        <Route path="/associations" element={<AssociationsPage />} />
        <Route path="/calculateur-de-zakat" element={<CalculatorPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<PostPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/profil" element={<AdminProfilePage />} />
        <Route path="/contacts" element={<ContactPage />} />
        <Route path="/mentions-legales" element={<LegalPage />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;