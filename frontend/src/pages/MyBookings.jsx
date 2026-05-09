import { useState } from 'react';
import { Search, Calendar as CalendarIcon, Clock, Mail, AlertCircle, RefreshCcw } from 'lucide-react';
import { fetchBookingsByEmail } from '../api/bookings';
import { formatDate, getStatusClass } from '../utils/helpers';
import Spinner from '../components/common/Spinner';

const MyBookings = () => {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!email) return;

    try {
      setLoading(true);
      setError(null);
      const result = await fetchBookingsByEmail(email);
      setBookings(result.data || []);
      setHasSearched(true);
    } catch (err) {
      setError(err.message || 'Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fadeIn" style={{ paddingTop: '40px', paddingBottom: '80px', maxWidth: '900px' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h1 style={{ fontSize: '36px', marginBottom: '16px' }}>My Bookings</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '16px' }}>
          Enter the email address you used to book your sessions.
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '24px', marginBottom: '40px' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="input-group" style={{ flexGrow: 1 }}>
            <label className="input-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input 
                type="email" 
                required 
                className="input-field" 
                placeholder="Enter your email..." 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ paddingLeft: '40px' }}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ height: '48px', minWidth: '120px' }} disabled={loading}>
            {loading ? <Spinner size={18} color="white" /> : 'Find Bookings'}
          </button>
        </form>
      </div>

      {error && (
        <div className="empty-state">
          <div className="empty-state-icon" style={{ color: 'var(--color-error)', borderColor: 'rgba(239, 68, 68, 0.2)', background: 'rgba(239, 68, 68, 0.1)' }}>
            <AlertCircle size={32} />
          </div>
          <h3>Failed to load</h3>
          <p style={{ color: 'var(--color-text-secondary)' }}>{error}</p>
          <button className="btn btn-primary" onClick={() => handleSearch()} style={{ marginTop: '16px' }}>
            <RefreshCcw size={16} /> Try Again
          </button>
        </div>
      )}

      {!error && hasSearched && !loading && bookings.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Search size={32} />
          </div>
          <h3>No bookings found</h3>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            We couldn't find any bookings associated with <strong>{email}</strong>.
          </p>
        </div>
      )}

      {!error && hasSearched && !loading && bookings.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Your Sessions ({bookings.length})</h3>
          
          {bookings.map((booking) => {
            const expert = booking.expertId; // populated via backend
            return (
              <div key={booking._id} className="card" style={{ padding: '24px', display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexGrow: 1 }}>
                  <img 
                    src={expert?.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${expert?.name || 'Unknown'}`} 
                    alt={expert?.name} 
                    style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} 
                  />
                  <div>
                    <h4 style={{ fontSize: '18px', marginBottom: '4px' }}>{expert?.name || 'Unknown Expert'}</h4>
                    <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>{expert?.category}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', flexGrow: 1 }}>
                  <div>
                    <div style={{ fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Date</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                      <CalendarIcon size={16} className="gradient-text" /> {formatDate(booking.date)}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Time</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                      <Clock size={16} className="gradient-text" /> {booking.timeSlot}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>Status</div>
                    <span className={`badge ${getStatusClass(booking.status)}`}>{booking.status}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
