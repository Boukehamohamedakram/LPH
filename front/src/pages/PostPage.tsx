import { useParams } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Post from "../components/section/Article";

export default function PostPage() {
  const { slug } = useParams<{ slug: string }>();

  return (
    <div>
      <Navbar />
      <Post slug={slug} />
      <Footer />
    </div>
  );
}