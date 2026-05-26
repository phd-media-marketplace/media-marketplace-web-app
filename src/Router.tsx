import { createBrowserRouter } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import Login from './features/auth/pages/Login';
import ForgetPassword from './features/auth/pages/ForgetPassword';
import ResetPassword from './features/auth/pages/ResetPassword';
import SignUpSuccess from './features/auth/pages/SignUpSuccess';
import NotFound from './components/universal/Not-found';
import Unauthorized from './components/universal/Unauthorized';
import { MainLayout } from './components/layout/MainLayout';
import AgencyOrIndividualRegister from './features/auth/pages/AgencyOrIndividualRegister';
import MediaPartnerRegister from './features/auth/pages/MediaPartnerRegister';
import LandingPage from './features/landing-page/pages/LandingPage';
import LandingLayout from './features/landing-page/pages/Layout';
import PublicMarketplacePage from './features/landing-page/pages/PublicMarketplacePage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { tenantRoutes, superAdminRoutes } from './config/routes.config';
import { TenantRouteGuard } from './components/TenantRouteGuard';
import type { TenantType } from './types/api';
import { ProtectedRoute } from './components/ProtectedRoute';

// Helper function to create tenant-specific protected routes
function createTenantRoutes(tenantType: TenantType): RouteObject[] {
  const routes = tenantRoutes[tenantType];
  
  return routes.map((route) => ({
    path: route.path,
    element: <ProtectedRoute allowedRoles={route.roles} allowedTenantTypes={[tenantType]} />,
    children: [
      {
        index: true,
        element: route.element
      }
    ]
  } as RouteObject));
}

function createSuperAdminRoutes(): RouteObject[] {
    return superAdminRoutes.map((route) => ({
        path: route.path,
        element: <ProtectedRoute allowedRoles={['SUPER_ADMIN']} />,
        children: [
            {
                index: true,
                element: route.element,
            },
        ],
    } as RouteObject));
}

export const router = createBrowserRouter([
    // Public routes
    {
        path: '/',
        element: <LandingLayout />,
        children: [
            {
                index: true,
                element: <LandingPage />
            },
            {
                path: 'marketplace',
                element: <PublicMarketplacePage />
            },
        ]
    },
    // {
    //     path: '/marketplace/:id',
    //     element: <PackageDetails />
    // },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/register-media-partner',
        element: <MediaPartnerRegister />
    },
    {
        path: '/register-agency-or-individual',
        element: <AgencyOrIndividualRegister />
    },
    {
        path: '/forget-password',
        element: <ForgetPassword/>
    },
    {
        path: '/reset-password',
        element: <ResetPassword/>
    },
    {
        path: '/signup-success',
        element: <SignUpSuccess/>
    },
    {
        path: '/unauthorized',
        element: <Unauthorized />
    },
    // Protected app routes with tenant prefixes
    {
        element: (
            <>
                <TenantRouteGuard />
                <MainLayout />
            </>
        ),
        children: [
            // Agency routes
            ...createTenantRoutes('AGENCY'),
            // Client routes
            ...createTenantRoutes('CLIENT'),
            // Media Partner routes
            ...createTenantRoutes('MEDIA_PARTNER'),
        ]
    },
    {
        element: <MainLayout />,
        children: [
            ...createSuperAdminRoutes(),
        ]
    },
    // Catch-all route for 404
    {
        path: '*',
        element: <NotFound />
    }
]);