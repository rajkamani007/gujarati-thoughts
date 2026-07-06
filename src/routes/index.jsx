import { createBrowserRouter } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import Home from '../pages/Home'
import QuoteImages from '../pages/QuoteImages'
import VideoStatus from '../pages/VideoStatus'
import Blog from '../pages/Blog'
import BlogDetail from '../pages/BlogDetail'
import Wallpapers from '../pages/Wallpapers'
import Contact from '../pages/Contact'
import PrivacyPolicy from '../pages/PrivacyPolicy'
import Terms from '../pages/Terms'
import About from '../pages/About'
import SearchResults from '../pages/SearchResults'
import Category from '../pages/Category'
import Detail from '../pages/Detail'
import { adminRoutes } from './adminRoutes'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'quote-images', element: <QuoteImages /> },
      { path: 'video-status', element: <VideoStatus /> },
      { path: 'blog', element: <Blog /> },
      { path: 'blog/:slug', element: <BlogDetail /> },
      { path: 'wallpapers', element: <Wallpapers /> },
      { path: 'contact', element: <Contact /> },
      { path: 'privacy-policy', element: <PrivacyPolicy /> },
      { path: 'terms-and-conditions', element: <Terms /> },
      { path: 'about-us', element: <About /> },
      { path: 'search', element: <SearchResults /> },
      { path: 'category/:slug', element: <Category /> },
      { path: 'detail/:type/:slug', element: <Detail /> },
    ],
  },
  ...adminRoutes,
])

export default router
