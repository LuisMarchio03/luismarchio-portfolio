import { blogPosts, BLOG_URL } from "../data/blogPosts"
import { SectionHead } from "./shared"

export const BlogSection = () => (
  <section className="section" id="blog" aria-labelledby="blog-titulo">
    <SectionHead
      no="09"
      id="blog-titulo"
      title={
        <>
          8-bit <span className="out">Chronicles</span>
        </>
      }
    />
    <p className="sec-lead" data-reveal>
      DevLogs, arquitetura e games retrô no meu blog. Os textos mais recentes:
    </p>

    <div className="blog-rows">
      {blogPosts.map((post, i) => (
        <a
          key={post.id}
          className="blog-row skew-el"
          href={`${BLOG_URL}/post/${post.id}`}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
        >
          <span className="n">{String(i + 1).padStart(2, "0")}</span>
          <span className="meta">
            {post.category}
            <br />
            {post.date}
          </span>
          <span className="txt">
            <h3>{post.title}</h3>
            <p>{post.description}</p>
          </span>
          <span className="arr" aria-hidden>↗</span>
        </a>
      ))}
    </div>

    <div data-reveal style={{ marginTop: 40 }}>
      <a className="btn" href={BLOG_URL} target="_blank" rel="noopener noreferrer">
        Ver todos os posts ↗
      </a>
    </div>
  </section>
)
