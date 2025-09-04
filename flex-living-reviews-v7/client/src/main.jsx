
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import './styles/index.css'
import Dashboard from './pages/Dashboard'
import Browse from './pages/Browse'

function AppShell() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <BrowserRouter>
      <header
        className={"transition-colors duration-300 sticky top-0 z-50"}
        style={{ 
          backgroundColor: scrolled ? '#20504f' : '#fff',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px', paddingLeft: '32px', paddingRight: '32px' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img
              src={scrolled ? "/flex logo 2.webp" : "/flex logo 1.webp"}
              alt="The Flex Logo"
              style={{ height: '40px', width: 'auto' }}
            />
          </Link>
          <nav className="flex gap-6">
            <Link to="/dashboard" style={{ color: scrolled ? '#fff' : '#20504f', fontWeight: 500 }}>Dashboard</Link>
            <Link to="/short-term-rentals/london" style={{ color: scrolled ? '#fff' : '#20504f', fontWeight: 500 }}>Browse</Link>
          </nav>
        </div>
      </header>
      <main className="container" style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/short-term-rentals/:city" element={<Browse />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<AppShell />)
