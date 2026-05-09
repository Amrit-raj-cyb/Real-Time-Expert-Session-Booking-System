import { Star } from 'lucide-react';
import { getRatingStars, truncate, CATEGORY_COLORS } from '../utils/helpers';
import { Link } from 'react-router-dom';

const ExpertCard = ({ expert }) => {
  const { filled, empty } = getRatingStars(expert.rating);
  const badgeClass = CATEGORY_COLORS[expert.category] || 'badge-indigo';

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
        <img
          src={expert.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${expert.name}`}
          alt={expert.name}
          style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover', background: 'rgba(255,255,255,0.05)' }}
        />
        <div>
          <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{expert.name}</h3>
          <span className={`badge ${badgeClass}`} style={{ marginBottom: '8px', display: 'inline-block' }}>
            {expert.category}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: 'var(--color-text-secondary)' }}>
            <div style={{ display: 'flex' }}>
              {[...Array(filled)].map((_, i) => (
                <Star key={`filled-${i}`} size={14} className="star-filled" />
              ))}
              {[...Array(empty)].map((_, i) => (
                <Star key={`empty-${i}`} size={14} className="star-empty" />
              ))}
            </div>
            <span style={{ marginLeft: '4px' }}>{expert.rating.toFixed(1)}</span>
            <span style={{ margin: '0 4px' }}>•</span>
            <span>{expert.experience} yrs exp</span>
          </div>
        </div>
      </div>
      
      <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '24px', flexGrow: 1 }}>
        {truncate(expert.bio, 100)}
      </p>

      <Link to={`/experts/${expert._id}`} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
        View Profile & Book
      </Link>
    </div>
  );
};

export default ExpertCard;
