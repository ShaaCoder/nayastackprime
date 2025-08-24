import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import AdminLayout from './pages/Admin/AdminLayout';
import HomePage from './pages/Home';
import PropertiesPage from './pages/Properties';
import PropertyDetailPage from './pages/PropertyDetail';
import AgentsPage from './pages/Agents';
import ContactPage from './pages/Contact';
import AdminDashboard from './pages/Admin/Dashboard';
import ManageProperties from './pages/Admin/ManageProperties';
import ManageLeads from './pages/Admin/ManageLeads';

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="properties" element={<ManageProperties />} />
          <Route path="leads" element={<ManageLeads />} />
          <Route path="agents" element={<div className="text-center p-8"><h2 className="text-xl font-semibold">Manage Agents - Coming Soon</h2></div>} />
          <Route path="users" element={<div className="text-center p-8"><h2 className="text-xl font-semibold">Manage Users - Coming Soon</h2></div>} />
          <Route path="settings" element={<div className="text-center p-8"><h2 className="text-xl font-semibold">Settings - Coming Soon</h2></div>} />
        </Route>

        {/* Public Routes */}
        <Route path="*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/properties" element={<PropertiesPage />} />
              <Route path="/properties/:id" element={<PropertyDetailPage />} />
              <Route path="/agents" element={<AgentsPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;