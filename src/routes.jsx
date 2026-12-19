import Layout from './components/Layout'
import Home from './pages/Home'
import Rooms from './pages/Rooms'
import RoomDetail from './pages/RoomDetail'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Guide from './pages/Guide'
import { Privacy, Terms } from './pages/Legal'
import NotFound from './pages/NotFound'
import { ROOMS } from './data/site'

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'room', element: <Rooms /> },
      {
        path: 'room/:slug',
        element: <RoomDetail />,
        getStaticPaths: () => ROOMS.map((r) => `room/${r.slug}`),
      },
      { path: 'about-us', element: <About /> },
      { path: 'omkareshwar-travel-guide', element: <Guide /> },
      { path: 'gallery', element: <Gallery /> },
      { path: 'contact-us', element: <Contact /> },
      { path: 'privacy-policy', element: <Privacy /> },
      { path: 'terms-and-conditions', element: <Terms /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
