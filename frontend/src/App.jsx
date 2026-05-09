import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/common/Navbar';
import ExpertListing from './pages/ExpertListing';
import ExpertDetail from './pages/ExpertDetail';
import BookingScreen from './pages/BookingScreen';
import MyBookings from './pages/MyBookings';

function App() {
  return (
    <Router>
      <Navbar />
      
      <main style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<ExpertListing />} />
          <Route path="/experts/:id" element={<ExpertDetail />} />
          <Route path="/book/:expertId" element={<BookingScreen />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          
          {/* Catch all route - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      
      <footer style={{ 
        padding: '24px', 
        textAlign: 'center', 
        borderTop: '1px solid var(--color-border)',
        color: 'var(--color-text-muted)',
        fontSize: '14px'
      }}>
        © {new Date().getFullYear()} ExpertConnect. All rights reserved.
      </footer>

      {/* Global Toast Notifications */}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--color-bg-card)',
            color: 'var(--color-text-primary)',
            border: '1px solid var(--color-border)',
            fontFamily: 'var(--font-primary)'
          },
          success: {
            iconTheme: {
              primary: 'var(--color-success)',
              secondary: 'white',
            },
          },
          error: {
            iconTheme: {
              primary: 'var(--color-error)',
              secondary: 'white',
            },
          },
        }}
      />
    </Router>
  );
}

export default App;
