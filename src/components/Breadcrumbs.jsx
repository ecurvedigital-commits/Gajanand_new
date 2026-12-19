import { Link } from 'react-router-dom'

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-white/80">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-marigold">{it.name}</span>
            ) : (
              <Link to={it.path} className="hover:text-marigold">{it.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
