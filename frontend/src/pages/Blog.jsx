import { Link } from 'react-router-dom'
import { useApi, useTitle } from '../api'
import { ArrowIcon, Status } from '../components/ui'
import PortoMask from '../components/PortoMask'

export function formatBlogDate(value) {
  if (!value) return ''
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function BlogCard({ post }) {
  return (
    <Link className="blog-card" to={`/blog/${post.slug}`}>
      <img src={post.image} alt={post.alt || post.title} />
      <p className="blog-meta">
        <span>{post.category}</span>
      </p>
      <h2>{post.title}</h2>
      <p className="blog-excerpt">{post.excerpt}</p>
      <time dateTime={post.published_on}>{formatBlogDate(post.published_on)}</time>
      <span className="blog-more">Read more</span>
    </Link>
  )
}

export default function Blog() {
  useTitle('Blog')
  const { data, loading, error } = useApi('/api/blog')
  const posts = data || []

  return (
    <div className="blog-page">
      <section className="blog-porto" aria-label="Blog banner">
        <PortoMask image="/banner/campus.jpg" className="blog-porto-mask" />
        <div className="wrap blog-porto-copy">
          <h1>Notices and seminars from the Rajol campus</h1>
          <p>Published college notices, including the national seminars and the C.S.C.A. note.</p>
          <a className="ab-cta blog-porto-btn" href="#posts">
            All posts
            <ArrowIcon />
          </a>
        </div>
      </section>
      <section className="blog-list" id="posts">
        <div className="wrap">
          <Status loading={loading} error={error}>
            {posts.length === 0 ? <p className="blog-empty">No posts yet.</p> : (
              <div className="blog-grid">
                {posts.map((post) => <BlogCard key={post.id} post={post} />)}
              </div>
            )}
          </Status>
        </div>
      </section>
    </div>
  )
}
