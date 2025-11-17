import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';

const HomePage = lazy(() => import('./pages/HomePage'));
const ActivitiesPage = lazy(() => import('./pages/ActivitiesPage'));
const WishesPage = lazy(() => import('./pages/WishesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const SendWishPage = lazy(() => import('./pages/SendWishPage'));

function Loading() {
  return (
    <div className="loading">
      <div className="loading-text">Loading…</div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        <Navbar />
        <main className="main-content">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/wishes" element={<WishesPage />} />
              <Route path="/send" element={<SendWishPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}
