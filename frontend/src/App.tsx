import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Register from './pages/Register';
import FindPartners from './pages/FindPartners';
import Dashboard from './pages/Dashboard';
import PartnerProfile from './pages/PartnerProfile';
import VerifiedPartnerships from './pages/VerifiedPartnerships';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="register" element={<Register />} />
          <Route path="find-partners" element={<FindPartners />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="organization/:id" element={<PartnerProfile />} />
          <Route path="verified" element={<VerifiedPartnerships />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
