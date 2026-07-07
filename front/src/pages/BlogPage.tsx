import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Header from "../components/section/Header";
import BlogContent from "../components/section/BlogContent";
import {useBlogContent} from "../hooks/useBlogContent";
import Loader from "../components/ui/Loader"



export default function Blog() {
  const { content, loading } = useBlogContent();

  if (loading || !content) return <Loader/>
  return (
    <div className="bg-white">
      <Navbar />
      <Header
        title={content.title}
        subtitle={content.subtitle}
      />
      <BlogContent/>

      <Footer />
    </div>
  );
}