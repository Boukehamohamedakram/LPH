import ArticleCard from "../ui/ArticleCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { usePosts } from "../../hooks/useWP";
import { readingTime } from "../../utils/utils";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "").trim();
}

export default function Blog() {
  const { posts, loading, error } = usePosts(null, "");
  const latestPosts = posts.slice(0, 3);

  return (
    <section className="w-full section-soft-bg py-8 md:py-16 px-4 md:px-14">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        <div>
          <h3 className="text-sm md:text-xl text-center md:text-left font-semibold bg-gradient-to-r from-[#0DA781] to-[#0B8964] bg-clip-text text-transparent mb-2">
            Notre blog
          </h3>
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between mb-8">
            <h2 className="text-3xl text-center md:text-left font-bold text-[#36394E] md:mb-6 leading-tight">
              Derniers articles
            </h2>
            <a
              href="/blog"
              className="hidden md:inline-flex text-[#36394E] font-semibold hover:underline items-center gap-1"
            >
              Voir plus d'articles →
            </a>
          </div>
        </div>

        {loading && <p className="text-gray-500 py-4">Chargement des articles…</p>}
        {error && <p className="text-red-600 py-4">Erreur : {error}</p>}

        {!loading && !error && (
          <div className="max-w-7xl mx-auto">

            {/* Desktop */}
            <div className="hidden md:grid grid-cols-3 gap-6">
              {latestPosts.map((post) => (
                <ArticleCard
                  key={post.id}
                  image={post._embedded?.["wp:featuredmedia"]?.[0]?.source_url}
                  description={stripHtml(post.excerpt.rendered)}
                  date={formatDate(post.date)}
                  time={`${readingTime(post.content?.rendered ?? "")} minutes`}
                  title={stripHtml(post.title.rendered)}
                  link={`blog/${post.slug}`}
                />
              ))}
            </div>

            {/* Mobile */}
            <div className="md:hidden p-4">
              <Swiper
                pagination={{ clickable: true }}
                spaceBetween={16}
                slidesPerView={1.1}
                centeredSlides
                autoHeight
                className="pb-8"
              >
                {latestPosts.map((post) => (
                  <SwiperSlide key={post.id}>
                    <ArticleCard
                      image={post._embedded?.["wp:featuredmedia"]?.[0]?.source_url}
                      description={stripHtml(post.excerpt.rendered)}
                      date={formatDate(post.date)}
                      time={`${readingTime(post.content?.rendered ?? "")} minutes`}
                      title={stripHtml(post.title.rendered)}
                      link={`blog/${post.slug}`}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="flex justify-end mt-6 pr-2">
                <a
                  href="/blog"
                  className="text-[#36394E] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  Voir plus d'articles →
                </a>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}