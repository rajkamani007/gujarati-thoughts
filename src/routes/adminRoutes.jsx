import { Navigate } from 'react-router-dom'
import ProtectedRoute from '../components/admin/ProtectedRoute'
import AdminLayout from '../layouts/admin/AdminLayout'
import AdminLogin from '../pages/admin/Login'
import AdminDashboard from '../pages/admin/Dashboard'
import AdminCategories from '../pages/admin/Categories'
import AdminQuotes from '../pages/admin/Quotes'
import QuoteEditor from '../pages/admin/QuoteEditor'
import AdminVideoStatus from '../pages/admin/VideoStatus'
import AdminBlogs from '../pages/admin/Blogs'
import AdminWallpapers from '../pages/admin/Wallpapers'
import AdminContacts from '../pages/admin/Contacts'
import AdminSettings from '../pages/admin/Settings'
import AdminProfile from '../pages/admin/Profile'

export const adminRoutes = [
  {
    path: '/admin/login',
    element: <AdminLogin />,
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: 'dashboard', element: <AdminDashboard /> },
      { path: 'categories', element: <AdminCategories /> },
      { path: 'quotes', element: <AdminQuotes /> },
      { path: 'quotes/create', element: <QuoteEditor /> },
      { path: 'quotes/:id/edit', element: <QuoteEditor /> },
      { path: 'video-status', element: <AdminVideoStatus /> },
      { path: 'blogs', element: <AdminBlogs /> },
      { path: 'wallpapers', element: <AdminWallpapers /> },
      { path: 'contacts', element: <AdminContacts /> },
      { path: 'settings', element: <AdminSettings /> },
      { path: 'profile', element: <AdminProfile /> },
    ],
  },
]
