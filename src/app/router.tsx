/* eslint-disable react-refresh/only-export-components */
import React, { Suspense, lazy } from 'react';
import { createBrowserRouter, Navigate, useParams } from 'react-router-dom';
import { App } from './App';

const Home = lazy(() => import('@/pages/Home/Home'));
const About = lazy(() => import('@/pages/About/About'));
const Products = lazy(() => import('@/pages/Products/Products'));
const Gallery = lazy(() => import('@/pages/Gallery/Gallery'));
const Contact = lazy(() => import('@/pages/Contact/Contact'));
const CategoryPage = lazy(() => import('@/pages/Categories/CategoryPage'));
const CorporateCategoryPage = lazy(() => import('@/pages/Categories/CorporateCategoryPage'));
const CorporateUniformsCategoryPage = lazy(() => import('@/pages/Categories/CorporateUniformsCategoryPage'));
const BlankCategoryPage = lazy(() => import('@/pages/Categories/BlankCategoryPage'));
const SchoolCategoryPage = lazy(() => import('@/pages/Categories/SchoolCategoryPage'));
const SchoolUniformsPage = lazy(() => import('@/pages/SchoolUniforms/SchoolUniformsPage'));
const SchoolUniformEnquiryPage = lazy(
  () => import('@/pages/SchoolUniformEnquiry/SchoolUniformEnquiryPage')
);
const ProductEnquiryPage = lazy(
  () => import('@/pages/ProductEnquiry/ProductEnquiryPage')
);
const AdminRegisterPage = lazy(() => import('@/pages/Admin/AdminRegisterPage'));
const AdminLoginPage = lazy(() => import('@/pages/Admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('@/pages/Admin/AdminDashboardPage'));
const PromotionalEventsCategoryPage = lazy(() => import('@/pages/Categories/PromotionalEventsCategoryPage'));
const SportsAcademicsCategoryPage = lazy(() => import('@/pages/Categories/SportsAcademicsCategoryPage'));

const LoadingFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-burgundy-200 border-t-burgundy-700 rounded-full animate-spin" />
  </div>
);

const RedirectCategoryAlias: React.FC<{ toPrefix?: string }> = ({ toPrefix = '/category' }) => {
  const { slug, category } = useParams<{ slug?: string; category?: string }>();
  const raw = slug || category || 'corporate';
  const target =
    raw === 'corporate-polo' || raw === 'corporate-polos' || raw === 'polos'
      ? 'corporate'
      : raw === 'uniforms' || raw === 'custom-corporate-uniforms'
        ? 'corporate-uniforms'
        : raw === 'blank-apparel' || raw === 'blank-apparel-wholesale'
          ? 'blank'
          : raw === 'promotional' || raw === 'promo' || raw === 'events'
            ? 'promotional-events'
            : raw === 'sports' || raw === 'academics' || raw === 'sportswear'
              ? 'sports-academics'
              : raw;
  return <Navigate to={`${toPrefix}/${target}`} replace />;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: 'about',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <About />
          </Suspense>
        ),
      },
      {
        path: 'products',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <Products />
          </Suspense>
        ),
      },
      {
        path: 'gallery',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <Gallery />
          </Suspense>
        ),
      },
      {
        path: 'category/:slug',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <CategoryPage />
          </Suspense>
        ),
      },
      {
        path: 'categories/:slug',
        element: <RedirectCategoryAlias />,
      },
      {
        path: 'category/corporate',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <CorporateCategoryPage />
          </Suspense>
        ),
      },
      {
        path: 'category/corporate-polo',
        element: <Navigate to="/category/corporate" replace />,
      },
      {
        path: 'category/corporate-uniforms',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <CorporateUniformsCategoryPage />
          </Suspense>
        ),
      },
      {
        path: 'category/blank',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <BlankCategoryPage />
          </Suspense>
        ),
      },
      {
        path: 'category/blank-apparel-wholesale',
        element: <Navigate to="/category/blank" replace />,
      },
      {
        path: 'category/school',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <SchoolCategoryPage />
          </Suspense>
        ),
      },
      {
        path: 'category/promotional-events',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <PromotionalEventsCategoryPage />
          </Suspense>
        ),
      },
      {
        path: 'category/promotional',
        element: <Navigate to="/category/promotional-events" replace />,
      },
      {
        path: 'category/promo',
        element: <Navigate to="/category/promotional-events" replace />,
      },
      {
        path: 'category/sports-academics',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <SportsAcademicsCategoryPage />
          </Suspense>
        ),
      },
      {
        path: 'category/sports',
        element: <Navigate to="/category/sports-academics" replace />,
      },
      {
        path: 'category/academics',
        element: <Navigate to="/category/sports-academics" replace />,
      },
      {
        path: 'products/aerosoft-polo-tshirts',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <CorporateCategoryPage />
          </Suspense>
        ),
      },
      {
        path: 'products/:category',
        element: <RedirectCategoryAlias />,
      },
      {
        path: 'contact',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <Contact />
          </Suspense>
        ),
      },
      {
        path: '*',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <Home />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: '/school-uniforms',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <SchoolUniformsPage />
      </Suspense>
    ),
  },
  {
    path: '/school-uniform-enquiry',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <SchoolUniformEnquiryPage />
      </Suspense>
    ),
  },
  {
    path: '/corporate-polo-enquiry',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ProductEnquiryPage category="corporate_polo" />
      </Suspense>
    ),
  },
  {
    path: '/corporate-uniform-enquiry',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ProductEnquiryPage category="corporate_uniform" />
      </Suspense>
    ),
  },
  {
    path: '/black-apparel-enquiry',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ProductEnquiryPage category="black_apparel" />
      </Suspense>
    ),
  },
  {
    path: '/promotional-tshirt-enquiry',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ProductEnquiryPage category="promotional_event" />
      </Suspense>
    ),
  },
  {
    path: '/sportswear-enquiry',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ProductEnquiryPage category="sportswear" />
      </Suspense>
    ),
  },
  {
    path: '/admin',
    element: <Navigate to="/admin/dashboard" replace />,
  },
  {
    path: '/admin/register',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <AdminRegisterPage />
      </Suspense>
    ),
  },
  {
    path: '/admin/login',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <AdminLoginPage />
      </Suspense>
    ),
  },
  {
    path: '/admin/dashboard',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <AdminDashboardPage />
      </Suspense>
    ),
  },
]);
