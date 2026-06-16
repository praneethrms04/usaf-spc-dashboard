import { lazy } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { AppLayout } from '@/components/layout';
import { PRIMARY_NAV, SECONDARY_NAV } from './navigation';
const StudentsPage = lazy(() => import('@/pages/students-page/StudentsPage'));
const PlaceholderPage = lazy(() => import('@/pages/placeholder-page/PlaceholderPage'));

// Every nav destination except Students renders the placeholder for now.
const placeholderRoutes = [...PRIMARY_NAV, ...SECONDARY_NAV]
  .filter((n) => n.path !== '/students')
  .map((n) => ({ path: n.path, element: <PlaceholderPage /> }));

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/students" replace /> },
      { path: 'students', element: <StudentsPage /> },
      ...placeholderRoutes,
      { path: '*', element: <Navigate to="/students" replace /> },
    ],
  },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
