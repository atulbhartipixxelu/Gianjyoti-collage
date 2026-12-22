import { Link, useParams } from 'react-router-dom'
import { useApi, useTitle } from '../api'
import { ArrowIcon, Status } from '../components/ui'
import { BlogCard, formatBlogDate } from './Blog'

function PostLink({ href, children }) {
  if (!href) return null
  if (href.startsWith('/')) {
    return (
      <Link className="ab-cta" to={href}>
        {children}
        <ArrowIcon />
      </Link>
    )
  }
  return (
    <a className="ab-cta" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowIcon />
    </a>
  )
}

function isMissingPost(error) {
  return /not found|No query results/i.test(String(error || ''))
}

export default function BlogPost() {
  const { slug } = useParams()
  const { data, loading, error } = useApi(`/api/blog/${slug}`)
  const post = data?.post
  const more = data?.more || []
  const missing = Boolean(error) && isMissingPost(error)
  const bannerSrc = post?.banner_image || post?.image
  const bannerAlt = post?.banner_alt || (String(bannerSrc || '').startsWith('/banner/') ? 'Banner photo' : (post?.alt || post?.title))
  useTitle(post?.title || (missing ? 'Post not found' : 'Blog'))

  const paragraphs = String(post?.body || '')
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)

  if (loading) return null

  if (missing) {
    return (
      <div className="blog-page blog-single-page">
        <div className="wrap blog-missing">
          <Link className="blog-back" to="/blog">Back to blog</Link>
          <h1>Post not found</h1>
          <p>This notice is not on the blog.</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="blog-page blog-single-page">
        <Status error={error} />
      </div>
    )
  }

  return (
    <div className="ab-page in-page blog-single-page">
      <section className="blog-single-hero">
        <img src={bannerSrc} alt={bannerAlt} />
        <div className="ab-hero-shade" />
        <div className="wrap blog-single-hero-copy">
          <Link className="blog-single-back" to="/blog">Back to blog</Link>
          <span className="ab-eyebrow">{post.category} · {formatBlogDate(post.published_on)}</span>
          <h1>{post.title}</h1>
          {post.excerpt ? <p>{post.excerpt}</p> : null}
        </div>
      </section>

      <article className="ab-story">
        <div className="wrap blog-single-article">
          {post.image ? (
            <img className="blog-single-photo" src={post.image} alt={post.alt || post.title} />
          ) : null}
          <div className="blog-single-body">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {post.link_url ? (
            <PostLink href={post.link_url}>{post.link_label || 'Open link'}</PostLink>
          ) : null}
        </div>
      </article>

      {more.length > 0 && (
        <section className="blog-more-posts">
          <div className="wrap">
            <div className="blog-more-head">
              <h2>More from the blog</h2>
              <Link to="/blog">All posts</Link>
            </div>
            <div className="blog-grid">
              {more.map((item) => <BlogCard key={item.id} post={item} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
