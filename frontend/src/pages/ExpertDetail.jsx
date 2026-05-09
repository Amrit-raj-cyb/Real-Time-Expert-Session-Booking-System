import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, Calendar as CalendarIcon, ArrowLeft } from 'lucide-react';
import { fetchExpertById } from '../api/experts';
import usePolling from '../hooks/usePolling';
import { formatDate, getRatingStars, CATEGORY_COLORS } from '../utils/helpers';
import Spinner from '../components/common/Spinner';

const ExpertDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // State for booking selection
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);

  const loadExpertDetail = async () => {
    try {
      // Don't set loading true on subsequent polls to avoid UI jitter
      if (!data) setLoading(true);
      const result = await fetchExpertById(id);
      setData(result.data);
      
      // Auto-select first available date if none selected
      if (!selectedDate && result.data.availableSlotsWithStatus.length > 0) {
        setSelectedDate(result.data.availableSlotsWithStatus[0].date);
      }
    } catch (err) {
      setError(err.message || 'Failed to load expert details');
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    loadExpertDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Real-time polling every 5 seconds to get latest slot status
  usePolling(loadExpertDetail, 5000, !error);

  const handleProceedToBook = () => {
    if (selectedDate && selectedTimeSlot) {
      navigate(`/book/${id}`, {
        state: { 
          expert: data.expert, 
          selectedDate, 
          selectedTimeSlot 
        }
      });
    }
  };

  if (loading && !data) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <Spinner size={40} />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container" style={{ paddingTop: '60px', textAlign: 'center' }}>
        <h2>Oops! Something went wrong</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginTop: '8px' }}>{error}</p>
        <button className="btn btn-primary" onClick={() => navigate('/')} style={{ marginTop: '24px' }}>
          Back to Experts
        </button>
      </div>
    );
  }

  const { expert, availableSlotsWithStatus } = data;
  const { filled, empty } = getRatingStars(expert.rating);
  const badgeClass = CATEGORY_COLORS[expert.category] || 'badge-indigo';

  // Find the slots for the currently selected date
  const activeDateSlots = availableSlotsWithStatus.find(s => s.date === selectedDate)?.slots || [];

  return (
    <div className="container animate-fadeIn" style={{ paddingTop: '40px', paddingBottom: '80px' }}>
      <button 
        onClick={() => navigate(-1)} 
        className="btn btn-ghost" 
        style={{ marginBottom: '32px', padding: '8px 16px' }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px' }}>
        
        {/* Left Column: Profile Info */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
              <img
                src={expert.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${expert.name}`}
                alt={expert.name}
                style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', background: 'rgba(255,255,255,0.05)', border: '4px solid var(--color-bg-secondary)' }}
              />
              <div>
                <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>{expert.name}</h1>
                <span className={`badge ${badgeClass}`}>{expert.category}</span>
              </div>
              
              <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', width: '100%', padding: '16px 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', marginTop: '8px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{expert.rating.toFixed(1)}</div>
                  <div style={{ display: 'flex', color: 'var(--color-warning)' }}>
                    {[...Array(filled)].map((_, i) => <Star key={i} size={14} className="star-filled" />)}
                  </div>
                </div>
                <div style={{ width: '1px', background: 'var(--color-border)' }}></div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{expert.experience}</div>
                  <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Years Exp.</div>
                </div>
              </div>

              <div style={{ textAlign: 'left', width: '100%', marginTop: '16px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>About Me</h3>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>{expert.bio}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Slot Selection (Real-time) */}
        <div style={{ flex: '1 1 500px' }}>
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Clock size={24} className="gradient-text" /> Book a Session
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
              Select a date and time to schedule your appointment. Times shown are in your local timezone.
            </p>

            {availableSlotsWithStatus.length === 0 ? (
              <div className="empty-state" style={{ padding: '40px 20px' }}>
                <CalendarIcon size={32} style={{ color: 'var(--color-text-muted)' }} />
                <h4>No Slots Available</h4>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>This expert has no available slots at the moment.</p>
              </div>
            ) : (
              <>
                {/* Date Selection */}
                <div style={{ marginBottom: '32px' }}>
                  <h4 style={{ fontSize: '15px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
                    Select Date
                  </h4>
                  <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }} className="no-scrollbar">
                    {availableSlotsWithStatus.map((group) => (
                      <button
                        key={group.date}
                        className={`card ${selectedDate === group.date ? 'btn-primary' : ''}`}
                        style={{ 
                          padding: '12px 20px', 
                          minWidth: '120px', 
                          textAlign: 'center', 
                          cursor: 'pointer',
                          background: selectedDate === group.date ? 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))' : 'var(--color-bg-card)',
                          borderColor: selectedDate === group.date ? 'transparent' : 'var(--color-border)',
                          flexShrink: 0
                        }}
                        onClick={() => {
                          setSelectedDate(group.date);
                          setSelectedTimeSlot(null); // Reset time slot when date changes
                        }}
                      >
                        <div style={{ fontSize: '12px', opacity: 0.8 }}>{new Date(group.date).toLocaleDateString('en-US', { weekday: 'short' })}</div>
                        <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{new Date(group.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Selection */}
                <div style={{ marginBottom: '40px' }}>
                  <h4 style={{ fontSize: '15px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
                    Select Time ({formatDate(selectedDate)})
                  </h4>
                  
                  {activeDateSlots.length === 0 ? (
                    <p style={{ color: 'var(--color-text-muted)' }}>No slots available for this date.</p>
                  ) : (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                      {activeDateSlots.map((slot) => {
                        let btnClass = 'slot-btn';
                        if (slot.isBooked) btnClass += ' slot-btn--booked';
                        else if (selectedTimeSlot === slot.time) btnClass += ' slot-btn--selected';

                        return (
                          <button
                            key={slot.time}
                            className={btnClass}
                            disabled={slot.isBooked}
                            onClick={() => setSelectedTimeSlot(slot.time)}
                          >
                            {slot.time}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Action */}
                <button 
                  className="btn btn-primary btn-lg" 
                  style={{ width: '100%', justifyContent: 'center' }}
                  disabled={!selectedDate || !selectedTimeSlot}
                  onClick={handleProceedToBook}
                >
                  Proceed to Book
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertDetail;
