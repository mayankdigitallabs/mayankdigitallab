"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, Instagram, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  instagramHandle,
  instagramPosts as fallbackInstagramPosts,
  instagramProfileUrl,
  type InstagramPost,
} from "@/data/instagram";

function PostMedia({
  post,
  sizes,
  rounded,
}: {
  post: InstagramPost;
  sizes: string;
  rounded?: boolean;
}) {
  if (post.image) {
    return (
      <Image
        src={post.image}
        alt={post.caption}
        fill
        sizes={sizes}
        className={`object-cover ${rounded ? "" : ""}`}
      />
    );
  }
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${post.gradient}`}
      aria-hidden="true"
    >
      <Instagram className="h-12 w-12 text-white/85 drop-shadow-lg" strokeWidth={1.5} />
    </div>
  );
}

export function InstagramCarousel({ posts }: { posts?: InstagramPost[] }) {
  const items = posts && posts.length > 0 ? posts : fallbackInstagramPosts;
  const [activePost, setActivePost] = useState<InstagramPost | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setActivePost(null), []);

  useEffect(() => {
    if (!activePost) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activePost, close]);

  const scrollByCards = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const delta = dir === "left" ? -el.clientWidth * 0.8 : el.clientWidth * 0.8;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <>
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Instagram"
            title={
              <>
                Follow us on{" "}
                <span style={{ color: "#d4820a" }}>@{instagramHandle}</span>
              </>
            }
            description="SEO tips, ad case studies, and behind-the-scenes from our growth team."
            action={
              <Link
                href={instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
              >
                <Instagram className="h-4 w-4" />
                Follow on Instagram
              </Link>
            }
          />

          <div className="relative mt-2">
            <button
              type="button"
              onClick={() => scrollByCards("left")}
              className="absolute left-0 top-1/2 z-10 hidden -translate-x-2 -translate-y-1/2 rounded-full border border-slate-200 bg-white p-2 shadow-md transition hover:bg-slate-50 sm:flex sm:-translate-x-4"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-5 w-5 text-slate-700" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards("right")}
              className="absolute right-0 top-1/2 z-10 hidden translate-x-2 -translate-y-1/2 rounded-full border border-slate-200 bg-white p-2 shadow-md transition hover:bg-slate-50 sm:flex sm:translate-x-4"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-5 w-5 text-slate-700" />
            </button>

            <div
              ref={scrollRef}
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((post) => (
                <button
                  type="button"
                  key={post.id}
                  onClick={() => setActivePost(post)}
                  className="group relative aspect-square w-[200px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 transition hover:-translate-y-1 hover:shadow-lg sm:w-[240px]"
                  aria-label={`Open Instagram post: ${post.caption}`}
                >
                  <PostMedia post={post} sizes="240px" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center gap-2 translate-y-2 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                    <Instagram className="h-5 w-5 text-white drop-shadow" />
                    <span className="text-xs font-semibold text-white drop-shadow">View post</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Instagram post"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          <div
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-square w-full bg-slate-100 md:w-3/5">
              <PostMedia post={activePost} sizes="(max-width: 768px) 100vw, 60vw" />
            </div>

            <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 text-white">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-ink-900">@{instagramHandle}</p>
                  <p className="text-xs text-slate-500">Mayank Digital Labs</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{activePost.caption}</p>
              <Link
                href={activePost.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
              >
                View on Instagram
                <ExternalLink className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
