import { Link } from 'react-router-dom'
import { useTitle } from '../api'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <section className="page-hero">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>This page is not on the campus map.</h1>
        <Link className="btn btn-red" to="/">Back to the gate</Link>
      </div>
    </section>
  )
}
