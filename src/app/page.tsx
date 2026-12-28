"use client";

import { useState } from "react";
import { Search, ArrowUpRight, ArrowDownRight, Heart } from "lucide-react";
import { SITE_CONFIG, ARTISTS, CATEGORIES, GENERATORS, GeneratorItem } from "../data/generators";

export default function Home() {
  const [commentSearch, setCommentSearch] = useState("");
  const [commentArtist, setCommentArtist] = useState("ALL");
  const [commentCategory, setCommentCategory] = useState("ALL");

  const [captionSearch, setCaptionSearch] = useState("");
  const [captionArtist, setCaptionArtist] = useState("ALL");
  const [captionCategory, setCaptionCategory] = useState("ALL");

  const filterItems = (
    type: "comment" | "caption",
    query: string,
    artist: string,
    category: string
  ) => {
    return GENERATORS.filter((item) => {
      const matchesType = item.type === type;
      const matchesArtist = artist === "ALL" || item.artist === artist;
      const matchesCategory = category === "ALL" || item.category.toUpperCase() === category;
      const matchesSearch =
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.brand.toLowerCase().includes(query.toLowerCase());
      return matchesType && matchesArtist && matchesCategory && matchesSearch;
    });
  };

  const filteredComments = filterItems("comment", commentSearch, commentArtist, commentCategory);
  const filteredCaptions = filterItems("caption", captionSearch, captionArtist, captionCategory);

  const getBadgeClasses = (style: GeneratorItem["badgeStyle"]) => {
    if (style === "black") return "bg-[#111111] text-white";
    if (style === "red") return "bg-[#DC2626] text-white";
    return "bg-neutral-100 text-[#111111] border border-black/10";
  };

  const renderCard = (item: GeneratorItem) => {
    const isReady = Boolean(item.url && item.url.trim() !== "");
    const CardTag = isReady ? "a" : "div";

    return (
      <CardTag
        key={item.id}
        {...(isReady ? { href: item.url, target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`group flex items-center justify-between bg-white p-4 rounded-xl border border-black/10 transition-all ${
          isReady
            ? "hover:border-[#DC2626] hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
            : "opacity-75 cursor-default"
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${getBadgeClasses(
              item.badgeStyle
            )}`}
          >
            {item.initials}
          </div>
          <div>
            <h3 className="font-semibold text-[15px] text-[#111111] group-hover:text-[#DC2626] transition-colors">
              {item.title}
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">{item.description}</p>
            <div className="font-mono text-[10px] tracking-wider uppercase text-neutral-400 mt-1.5">
              <span className="text-[#DC2626] font-bold">{item.artist}</span> &bull; {item.category} &bull; {item.brand}
            </div>
          </div>
        </div>

        {isReady ? (
          <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#DC2626] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-500 shrink-0">
            Soon
          </span>
        )}
      </CardTag>
    );
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="bg-white px-6 py-4 flex justify-between items-center border-b border-black/10 sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
          <span className="font-serif tracking-widest text-sm font-bold uppercase">
            {SITE_CONFIG.brandTitle}
          </span>
        </div>
        <div className="flex gap-5 font-mono text-xs uppercase tracking-wider">
          <a href="#comment-directory" className="hover:text-[#DC2626] transition">
            Comments
          </a>
          <a href="#caption-directory" className="hover:text-[#DC2626] transition">
            Captions
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[#111111] text-white px-6 py-14 md:py-20 border-b-4 border-[#DC2626]">
        <div className="max-w-xl mx-auto">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#DC2626] mb-3">
            {SITE_CONFIG.fullNames}
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight uppercase mb-5">
            {SITE_CONFIG.brandTitle}
          </h1>
          <h2 className="font-mono text-sm tracking-widest uppercase text-white/90 mb-2">
            ENGAGEMENT &amp; COMMENT DIRECTORY
          </h2>
          <p className="text-sm text-neutral-400 max-w-md mb-8">{SITE_CONFIG.heroSubtitle}</p>

          <a
            href="#comment-directory"
            className="inline-flex items-center gap-3 bg-[#DC2626] text-white font-mono text-xs uppercase tracking-wider px-6 py-3.5 rounded-sm hover:bg-red-700 transition"
          >
            Explore Generators <ArrowDownRight className="w-4 h-4" />
          </a>

          {/* Framed Photo */}
          <div className="mt-12 border border-white/15 p-3 bg-white/[0.02]">
            <div className="flex justify-between font-mono text-[10px] tracking-widest text-neutral-400 mb-2">
              <span>01 / ARCHIVE</span>
              <span className="text-[#DC2626]">PERTH &bull; SANTA</span>
            </div>
            <div className="aspect-[4/5] bg-neutral-900 overflow-hidden flex items-center justify-center">
              <img
                src={SITE_CONFIG.heroImage}
                alt={SITE_CONFIG.fullNames}
                className="w-full h-full object-cover grayscale contrast-110"
              />
            </div>
          </div>
        </div>
      </section>


            {/* 02 / Comment Directory */}
      <section id="comment-directory" className="max-w-xl w-full mx-auto px-6 py-16">
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-2">
          02 / THE DIRECTORY
        </p>
        <h2 className="font-serif text-4xl uppercase leading-none text-[#111111]">
          COMMENT <span className="italic lowercase block text-[#DC2626]">generators</span>
        </h2>
        <p className="text-sm text-neutral-600 mt-3 mb-8">
          Filter by artist and campaign category below.
        </p>

        {/* Search Input */}
        <div className="relative mb-5">
          <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={commentSearch}
            onChange={(e) => setCommentSearch(e.target.value)}
            placeholder="Search comment generators..."
            className="w-full bg-white pl-11 pr-4 py-3.5 rounded-xl border border-black/15 text-sm focus:outline-none focus:border-[#DC2626]"
          />
        </div>

        {/* Row 1: Artist Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-2 no-scrollbar">
          {ARTISTS.map((artist) => (
            <button
              key={artist}
              onClick={() => setCommentArtist(artist)}
              className={`px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider whitespace-nowrap transition ${
                commentArtist === artist
                  ? "bg-[#111111] text-white"
                  : "bg-white text-[#111111] border border-black/15 hover:border-black"
              }`}
            >
              {artist}
            </button>
          ))}
        </div>

        {/* Row 2: Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCommentCategory(cat)}
              className={`px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider whitespace-nowrap transition ${
                commentCategory === cat
                  ? "bg-[#DC2626] text-white"
                  : "bg-white text-[#111111] border border-black/15 hover:border-black"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Reminder Banner */}
        <div className="bg-white border border-black/10 rounded-xl p-3.5 text-xs text-neutral-700 flex items-center gap-2.5 mb-8">
          <Heart className="w-4 h-4 text-[#DC2626] fill-[#DC2626] shrink-0" />
          <span>Tip: Add black, white, or red heart emojis at the end of your generated comments!</span>
        </div>

        {/* Generator List */}
        <div className="space-y-3">
          {filteredComments.length > 0 ? (
            filteredComments.map(renderCard)
          ) : (
            <p className="text-center text-sm text-neutral-500 py-8">No comment generators found.</p>
          )}
        </div>
      </section>

      {/* 03 / Caption Directory */}
      <section id="caption-directory" className="max-w-xl w-full mx-auto px-6 pb-20">
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-2">
          03 / CAPTION DIRECTORY
        </p>
        <h2 className="font-serif text-4xl uppercase leading-none text-[#111111]">
          CAPTION <span className="italic lowercase block text-[#DC2626]">generators</span>
        </h2>

        <div className="relative my-6">
          <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={captionSearch}
            onChange={(e) => setCaptionSearch(e.target.value)}
            placeholder="Search caption generators..."
            className="w-full bg-white pl-11 pr-4 py-3.5 rounded-xl border border-black/15 text-sm focus:outline-none focus:border-[#DC2626]"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-2 no-scrollbar">
          {ARTISTS.map((artist) => (
            <button
              key={artist}
              onClick={() => setCaptionArtist(artist)}
              className={`px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider whitespace-nowrap transition ${
                captionArtist === artist
                  ? "bg-[#111111] text-white"
                  : "bg-white text-[#111111] border border-black/15 hover:border-black"
              }`}
            >
              {artist}
            </button>
          ))}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCaptionCategory(cat)}
              className={`px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider whitespace-nowrap transition ${
                captionCategory === cat
                  ? "bg-[#DC2626] text-white"
                  : "bg-white text-[#111111] border border-black/15 hover:border-black"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredCaptions.length > 0 ? (
            filteredCaptions.map(renderCard)
          ) : (
            <p className="text-center text-sm text-neutral-500 py-8">No caption generators found.</p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111111] text-white px-6 py-12 mt-auto border-t-4 border-[#DC2626]">
        <div className="max-w-xl mx-auto">
          <p className="font-serif text-lg">
            {SITE_CONFIG.brandTitle}{" "}
            <span className="italic text-neutral-400">For Perth Tanapon &amp; Santa Pongsapak</span>
          </p>
          <p className="font-mono text-[10px] tracking-widest text-neutral-400 uppercase mt-1">
            {SITE_CONFIG.footerCredit}
          </p>
          <div className="flex items-center justify-between font-mono text-xs mt-6">
            <div className="flex gap-6">
              {SITE_CONFIG.instagramUrl && (
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#DC2626] transition"
                >
                  Instagram &#8599;
                </a>
              )}
              {SITE_CONFIG.twitterUrl && (
                <a
                  href={SITE_CONFIG.twitterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#DC2626] transition"
                >
                  X &#8599;
                </a>
              )}
            </div>
            <a href="/admin" className="text-neutral-500 hover:text-white transition text-[11px]">
              Manage
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
