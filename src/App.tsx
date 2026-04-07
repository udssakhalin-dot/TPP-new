/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import TariffsPage from './pages/TariffsPage';
import ApplicationPage from './pages/ApplicationPage';
import AdminPage from './pages/AdminPage';
import VEDPage from './pages/VEDPage';
import ExhibitionsPage from './pages/ExhibitionsPage';
import CompanyPage from './pages/CompanyPage';
import CompanyDashboard from './pages/CompanyDashboard';
import ContractingPublicPage from './pages/ContractingPublicPage';
import ContractingDashboard from './pages/ContractingDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/tariffs" element={<TariffsPage />} />
          <Route path="/application" element={<ApplicationPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/ved" element={<VEDPage />} />
          <Route path="/exhibitions" element={<ExhibitionsPage />} />
          <Route path="/company/:id" element={<CompanyPage />} />
          <Route path="/dashboard" element={<CompanyDashboard />} />
          <Route path="/contracting" element={<ContractingPublicPage />} />
          <Route path="/contracting/dashboard" element={<ContractingDashboard />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
