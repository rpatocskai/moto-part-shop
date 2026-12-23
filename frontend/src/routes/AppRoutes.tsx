import { PageHeader } from '@/components/common/PageHeader';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { MainLayout } from '@/components/layout/MainLayout';
import { CartPage } from '@/pages/CartPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { ProductListPage } from '@/pages/ProductListPage';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

const Placeholder = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <PageHeader title={title} subtitle={subtitle || 'Ez az oldal fejlesztés alatt áll.'} />
);

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Publikus webshop útvonalak */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Placeholder title="Főoldal" />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        {/* Kötelező jogi oldalak */}
        <Route path="/aszf" element={<Placeholder title="Általános Szerződési Feltételek" />} />
        <Route path="/adatvedelem" element={<Placeholder title="Adatkezelési tájékoztató" />} />
        <Route path="/impresszum" element={<Placeholder title="Impresszum" />} />
        <Route path="/elallas" element={<Placeholder title="14 napos elállási nyilatkozat" />} />
      </Route>

      {/* Admin bejelentkezés (publikus) */}
      <Route path="/admin/login" element={<Placeholder title="Admin Bejelentkezés" />} />

      {/* Védett Admin felület */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/orders" replace />} />
          <Route path="orders" element={<Placeholder title="Beérkező rendelések" />} />
          <Route path="stock" element={<Placeholder title="Készletkezelő" />} />
        </Route>
      </Route>

      {/* 404 - Nem létező útvonal esetén irányítás a főoldalra */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
