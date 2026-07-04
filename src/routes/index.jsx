import { createBrowserRouter } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <div className="starter-placeholder" />,
      },
    ],
  },
])

export default router
