import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import CitizenDashboard from './pages/citizen/Dashboard';
import ReportIssue from './pages/citizen/ReportIssue';
import AuthorityDashboard from './pages/authority/Dashboard';

function App() {
  const [role, setRole] = useState<string | null>(localStorage.getItem('role'));

  useEffect(() => {
    const checkRole = () => setRole(localStorage.getItem('role'));
    window.addEventListener('storage', checkRole);
    return () => window.removeEventListener('storage', checkRole);
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground font-sans">
        <Routes>
          <Route path="/" element={
            !role ? <Navigate to="/login" /> : 
            role === 'CITIZEN' ? <Navigate to="/citizen" /> : 
            <Navigate to="/authority" />
          } />
          
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/citizen/*" element={<CitizenDashboard />} />
          <Route path="/citizen/report" element={<ReportIssue />} />
          
          <Route path="/authority/*" element={<AuthorityDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
