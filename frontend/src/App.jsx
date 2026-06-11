import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Alert from './components/Alert';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Drivers from './pages/Drivers';
import Teams from './pages/Teams';
import Calendar from './pages/Calendar';
import News from './pages/News';
import DriverProfile from './pages/DriverProfile';
import TeamProfile from './pages/TeamProfile';
import CircuitDetail from './pages/CircuitDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';

// Custom CSS
import './styles/main.css';
import './styles/components.css';

// 404 Error Page Component (F1 Themed)
function NotFoundPage() {
  return (
    <div className="container" style={{
      paddingTop: '160px',
      paddingBottom: '120px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh'
    }}>
      <span style={{ fontSize: '72px', color: 'var(--red-f1)' }}>🚨</span>
      <h1 style={{ fontSize: '48px', textTransform: 'uppercase', marginTop: '16px' }}>404 - Grid Penalty</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '18px', maxWidth: '500px', margin: '16px auto 32px auto' }}>
        You have strayed off the track! The page you are looking for does not exist or has been removed from the calendar.
      </p>
      <Link to="/" className="btn btn-primary">
        Return to Home Grid
      </Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Alert />
        
        {/* Main Content Area */}
        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/drivers/:id" element={<DriverProfile />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/teams/:id" element={<TeamProfile />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/circuit/:id" element={<CircuitDetail />} />
            <Route path="/news" element={<News />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes */}
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="/admin" element={
              <ProtectedRoute adminOnly={true}>
                <AdminDashboard />
              </ProtectedRoute>
            } />

            {/* 404 Catch All */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
