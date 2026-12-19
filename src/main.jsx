import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes'
import './index.css'

// Every route in `routes` is pre-rendered to static HTML at build time (SEO),
// then hydrated into a normal React app in the browser.
export const createRoot = ViteReactSSG({ routes })
