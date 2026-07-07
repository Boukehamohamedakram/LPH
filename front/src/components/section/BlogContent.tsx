import { useState, useDeferredValue, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { stripHtml, formatDate, readingTime } from "../../utils/utils";

import BlogSidebar from "../layout/SideBarCategory";
import ArticleCardDesktop from "../ui/ArticleCardBlog";
import ArticleCardMobile from "../ui/ArticleCard";
import FilterDropdown from "../ui/FilterDropdown";
import Pagination from "../layout/Pagination";
import { usePosts, useCategories } from "../../hooks/useWP";
import MagnifyerIcon from "../../assets/icons/magnifyer.svg";

const POSTS_PER_PAGE = 3;

export default function BlogContent() {
  const [search, setSearch] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [openCategory, setOpenCategory] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const categoryRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const deferredSearch = useDeferredValue(search);

  const { categories, totalCount, loading: catsLoading } = useCategories();
  const { posts, loading, error } = usePosts(selectedSlug, deferredSearch);
  const empty = !loading && !error && posts.length === 0;

  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const paginated = posts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);

  const activeCategoryName = selectedSlug
    ? (categories.find((c) => c.slug === selectedSlug)?.name ?? null)
    : null;

  const toggleCategory = (name: string) => {
    const cat = categories.find((c) => c.name === name);
    if (!cat) return;
    setSelectedSlug((prev) => (prev === cat.slug ? null : cat.slug));
    setCurrentPage(1);
    setOpenCategory(false);
  };

  // Reset page on search/filter change
  useEffect(() => { setCurrentPage(1); }, [deferredSearch, selectedSlug]);

  useEffect(() => {
    if (!openCategory) return;
    const handler = (e: MouseEvent) => {
      if (!categoryRef.current?.contains(e.target as Node)) setOpenCategory(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [openCategory]);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    if (topRef.current) {
      const top = topRef.current.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const StateMessages = () => (
    <>
      {loading && <p className="text-gray-500 py-4">Chargement des articles…</p>}
      {error   && <p className="text-red-600 py-4">Erreur : {error}</p>}
      {empty   && (
        <div className="flex flex-col items-center justify-center text-center gap-2 py-8 md:py-16">
          <p className="text-gray-700 font-semibold">Aucun article disponible.</p>
          <p className="text-sm text-gray-400">
            {search || selectedSlug ? "Essayez de modifier vos filtres." : "Revenez bientôt !"}
          </p>
          {(search || selectedSlug) && (
            <button
              onClick={() => { setSearch(""); setSelectedSlug(null); }}
              className="mt-2 text-[#0DA781] text-sm font-medium underline underline-offset-2"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      )}
    </>
  );

  return (
    <section className="w-full section-soft-bg py-8 md:py-16 px-4 md:px-14">

      <div className="hidden md:grid grid-cols-[30%_70%] gap-4 items-start">
        <BlogSidebar
          categories={categories}
          totalCount={totalCount}
          categoriesLoading={catsLoading}
          search={search}
          onSearch={setSearch}
          selectedSlug={selectedSlug}
          onCategory={setSelectedSlug}
        />

        <div ref={topRef} className="flex flex-col gap-6">
          <StateMessages />
          {paginated.map((post) => (
            <ArticleCardDesktop key={post.id} post={post} />
          ))}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              goToPage={goToPage}
            />
          )}
        </div>
      </div>

      <div className="md:hidden space-y-4">

        <div
          className="flex items-center gap-2 bg-[#F5F5F5] rounded-lg px-3 py-2.5 border-2 border-transparent focus-within:border-[#E0E0E0] transition cursor-text"
          onClick={(e) => (e.currentTarget.querySelector("input") as HTMLInputElement)?.focus()}
        >
          <img src={MagnifyerIcon} alt="Rechercher" className="w-4 h-4 flex-shrink-0 opacity-40" />
          <input
            type="text"
            placeholder="Rechercher un article…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-sm bg-transparent text-[#36394E] placeholder-gray-400 focus:outline-none"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-gray-400 hover:text-gray-600 text-lg leading-none transition"
              aria-label="Effacer"
            >
              x
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <FilterDropdown
            ref={categoryRef}
            label="Catégories"
            options={catsLoading ? [] : categories.map((c) => c.name)}
            selected={activeCategoryName ? [activeCategoryName] : []}
            open={openCategory}
            setOpen={setOpenCategory}
            toggleSelection={toggleCategory}
            clear={() => setSelectedSlug(null)}
          />
          {!loading && !error && (
            <span className="ml-auto text-xs text-gray-400">
              {posts.length} article{posts.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>

        <StateMessages />

        {!loading && !error && posts.length > 0 && (
          <Swiper
            pagination={{ clickable: true }}
            spaceBetween={16}
            slidesPerView={1.1}
            centeredSlides
            autoHeight
            className="pb-8"
          >
            {posts.map((post) => (
              <SwiperSlide key={post.id}>
                <ArticleCardMobile
                  key={post.id}
                  image={post._embedded?.["wp:featuredmedia"]?.[0]?.source_url}
                  description={stripHtml(post.excerpt.rendered)}
                  date={formatDate(post.date)}
                  time={`${readingTime(post.content?.rendered ?? "")} minutes`}
                  title={stripHtml(post.title.rendered)}
                  link= {`/blog/${post.slug}`}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        )}

      </div>
    </section>
  );
}