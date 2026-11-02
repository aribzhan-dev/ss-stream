import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'

import { RequireAuth } from '@/features/auth/RequireAuth'
import { LoadingState } from '@/shared/ui'

const LandingPage = lazy(() => import('@/features/landing/LandingPage'))
const LoginPage = lazy(() => import('@/features/auth/LoginPage'))
const AdminLayout = lazy(() => import('@/features/admin/layout/AdminLayout'))
const DashboardPage = lazy(() => import('@/features/admin/dashboard/DashboardPage'))
const LeadsPage = lazy(() => import('@/features/admin/leads/LeadsPage'))
const PlansPage = lazy(() => import('@/features/admin/plans/PlansPage'))
const ProductsPage = lazy(() => import('@/features/admin/products/ProductsPage'))
const OfferingsPage = lazy(() => import('@/features/admin/offerings/OfferingsPage'))
const SettingsPage = lazy(() => import('@/features/admin/settings/SettingsPage'))

const withSuspense = (element: ReactNode) => <Suspense fallback={<LoadingState />}>{element}</Suspense>

export const router = createBrowserRouter([
  { path: '/', element: withSuspense(<LandingPage />) },
  { path: '/admin/login', element: withSuspense(<LoginPage />) },
  {
    path: '/admin',
    element: <RequireAuth>{withSuspense(<AdminLayout />)}</RequireAuth>,
    children: [
      { index: true, element: withSuspense(<DashboardPage />) },
      { path: 'leads', element: withSuspense(<LeadsPage />) },
      { path: 'plans', element: withSuspense(<PlansPage />) },
      { path: 'products', element: withSuspense(<ProductsPage />) },
      { path: 'offerings', element: withSuspense(<OfferingsPage />) },
      { path: 'settings', element: withSuspense(<SettingsPage />) },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
