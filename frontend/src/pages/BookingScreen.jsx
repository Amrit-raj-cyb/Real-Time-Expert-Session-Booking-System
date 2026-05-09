import { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, Calendar as CalendarIcon } from 'lucide-react';
import { createBooking } from '../api/bookings';
import { formatDate } from '../utils/helpers';
import toast from 'react-hot-toast';

const BookingScreen = () => {
  const { expertId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // If user navigated directly here without selecting a slot, redirect back
  useEffect(() => {
    if (!location.state?.expert || !location.state?.selectedDate || !location.state?.selectedTimeSlot) {
      toast.error('Please select a slot first');
      navigate(`/experts/${expertId}`);
    }
  }, [location.state, expertId, navigate]);

  if (!location.state?.expert) return null;

  const { expert, selectedDate, selectedTimeSlot } = location.state;

  // Manual form validation without complex schemas to save time (though I could use zod)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    try {
      setIsSubmitting(true);
      
      const bookingPayload = {
        expertId,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        ...data
      };

      await createBooking(bookingPayload);
      setIsSuccess(true);
      toast.success('Booking confirmed successfully!');
    } catch (error) {
      toast.error(error.message || 'Failed to confirm booking. The slot might have been taken.');
      // If it's a conflict (409), the user should pick another slot
      if (error.message.includes('already booked')) {
        setTimeout(() => {
          navigate(`/experts/${expertId}`);
        }, 2000);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="container animate-fadeInScale" style={{ paddingTop: '80px', display: 'flex', justifyContent: 'center' }}>
        <div className="card" style={{ padding: '48px 32px', textAlign: 'center', maxWidth: '500px', width: '100%' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-success)', marginBottom: '24px' }}>
            <CheckCircle size={40} />
          </div>
          <h2 style={{ fontSize: '28px', marginBottom: '16px' }}>Booking Confirmed!</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
            Your session with <strong>{expert.name}</strong> is confirmed for <br/>
            <span style={{ color: 'var(--color-text-primary)', fontWeight: 'bold' }}>{formatDate(selectedDate)} at {selectedTimeSlot}</span>
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => navigate('/')}>
              Browse Experts
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/my-bookings')}>
              View My Bookings
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fadeIn" style={{ paddingTop: '40px', paddingBottom: '80px', maxWidth: '800px' }}>
      <button 
        onClick={() => navigate(-1)} 
        className="btn btn-ghost" 
        style={{ marginBottom: '32px', padding: '8px 16px' }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <h1 style={{ fontSize: '32px', marginBottom: '32px' }}>Complete Booking</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Booking Summary */}
        <div className="card" style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(6, 182, 212, 0.05))', border: '1px solid var(--color-border)' }}>
          <h3 style={{ fontSize: '18px', marginBottom: '16px', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Session Summary</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <img src={expert.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${expert.name}`} alt={expert.name} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
            <div>
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{expert.name}</div>
              <div style={{ color: 'var(--color-text-secondary)' }}>{expert.category}</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', paddingTop: '16px', borderTop: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CalendarIcon size={18} className="gradient-text" />
              <span style={{ fontWeight: '500' }}>{formatDate(selectedDate)}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={18} className="gradient-text" />
              <span style={{ fontWeight: '500' }}>{selectedTimeSlot}</span>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="glass-panel" style={{ padding: '32px' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  className="input-field" 
                  placeholder="John Doe"
                  maxLength={100}
                />
              </div>
              <div className="input-group">
                <label className="input-label">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  className="input-field" 
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Phone Number</label>
              <input 
                type="tel" 
                name="phone" 
                required 
                className="input-field" 
                placeholder="10-digit number"
                pattern="[0-9]{10}"
                title="Please enter exactly 10 digits"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Notes for the Expert (Optional)</label>
              <textarea 
                name="notes" 
                className="input-field" 
                placeholder="Briefly describe what you'd like to discuss..."
                rows={4}
                style={{ resize: 'vertical' }}
                maxLength={500}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-lg" 
              style={{ marginTop: '16px', justifyContent: 'center' }}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingScreen;
