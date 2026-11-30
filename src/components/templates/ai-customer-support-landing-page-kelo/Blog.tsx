import { content } from "@/content";
import type { Post } from "@/content";
import { CardToArticle } from "@/components/arc/card-to-article/card-to-article";
import type { ArticleItem } from "@/components/arc/card-to-article/card-to-article";

export default function Blog01Kelo({ className }: { className?: string }) {
  const items: ArticleItem[] = content.posts.map((post: Post) => ({
    id: post.id,
    title: post.headline,
    tag: post.tag,
    meta: `${post.date} · ${post.author}`,
    image: post.image,
    imageAlt: post.title,
    body: (
      <>
        <h3 className="mb-3 text-[20px] md:text-[22px] font-semibold leading-[1.3] text-[#101010]">{post.title}</h3>
        <p className="mb-5 text-[16px] md:text-[17px] font-medium leading-[1.6] text-[#101010]">{post.summary}</p>
        {post.paragraphs.map((paragraph, index) => (
          <p key={index} className="mb-4 text-[15px] leading-[1.7] text-[#3a3a3a]">
            {paragraph}
          </p>
        ))}
        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-[44px] items-center font-semibold text-[#00bc7c] hover:underline"
        >
          Baca di situs resmi Kalurahan Purwobinangun →
        </a>
      </>
    ),
  }));

  return (
    <>
      <section id="kabar" className={"bg-white py-14 md:py-20 px-4 md:px-20 font-sans " + (className || "")}>
        <div className="max-w-[1200px] mx-auto">
          {/* HEADER ROW */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8 md:mb-10">
            <div className="max-w-2xl">
              <h2 className="font-medium text-[32px] sm:text-4xl md:text-[48px] text-[#101010] leading-[1.15] m-0">
                {content.sectionHeadings.kabar.heading}
              </h2>
              <p className="mt-3 text-[15px] text-[#898989]">Ketuk kartu untuk membaca kabar selengkapnya.</p>
            </div>
          </div>

          {/* ARTICLE CARDS */}
          <CardToArticle items={items} aspectRatio={4 / 3} closeLabel="Tutup artikel" />
        </div>
      </section>
    </>
  );
}
