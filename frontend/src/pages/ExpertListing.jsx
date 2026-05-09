import { useState, useEffect } from 'react';
import { Search, Filter, AlertCircle, RefreshCcw } from 'lucide-react';
import { fetchExperts } from '../api/experts';
import useDebounce from '../hooks/useDebounce';
import ExpertCard from '../components/ExpertCard';
import SkeletonCard from '../components/common/SkeletonCard';
import { CATEGORIES } from '../utils/helpers';

const ExpertListing = () => {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const loadExperts = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchExperts({
        page,
        limit: 9,
        search: debouncedSearchTerm,
        category,
      });
      setExperts(data.data);
      setPagination({
        currentPage: data.pagination.currentPage,
        totalPages: data.pagination.totalPages,
      });
    } catch (err) {
      setError(err.message || 'Failed to load experts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExperts(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm, category]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      loadExperts(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="container animate-fadeIn" style={{ paddingTop: '40px', paddingBottom: '80px' }}>
      {/* Header Section */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h1 style={{ fontSize: '42px', marginBottom: '16px' }}>
          Find the Right <span className="gradient-text">Expert</span>
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
          Connect with top-tier professionals across various domains and book real-time sessions.
        </p>
      </div>

      {/* Filters Section */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: '24px', 
          marginBottom: '40px', 
          display: 'flex', 
          gap: '16px', 
          flexWrap: 'wrap',
          alignItems: 'flex-end'
        }}
      >
        <div className="input-group" style={{ flexGrow: 1, minWidth: '250px' }}>
          <label className="input-label">Search Experts</label>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input
              type="text"
              className="input-field"
              placeholder="Search by name or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '40px' }}
            />
          </div>
        </div>

        <div className="input-group" style={{ minWidth: '200px' }}>
          <label className="input-label">Category</label>
          <div style={{ position: 'relative' }}>
            <Filter size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <select
              className="input-field"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ paddingLeft: '40px', appearance: 'none', cursor: 'pointer' }}
            >
              <option value="">All Categories</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="empty-state">
          <div className="empty-state-icon" style={{ color: 'var(--color-error)', borderColor: 'rgba(239, 68, 68, 0.2)', background: 'rgba(239, 68, 68, 0.1)' }}>
            <AlertCircle size={32} />
          </div>
          <h3>Oops! Something went wrong</h3>
          <p style={{ color: 'var(--color-text-secondary)' }}>{error}</p>
          <button className="btn btn-primary" onClick={() => loadExperts(pagination.currentPage)} style={{ marginTop: '16px' }}>
            <RefreshCcw size={16} /> Try Again
          </button>
        </div>
      )}

      {/* Grid */}
      {!error && (
        <>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '24px',
            marginBottom: '48px'
          }}>
            {loading ? (
              [...Array(6)].map((_, i) => <SkeletonCard key={i} />)
            ) : experts.length > 0 ? (
              experts.map(expert => (
                <ExpertCard key={expert._id} expert={expert} />
              ))
            ) : null}
          </div>

          {/* Empty State */}
          {!loading && experts.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Search size={32} />
              </div>
              <h3>No experts found</h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                Try adjusting your search or category filter.
              </p>
              <button 
                className="btn btn-secondary" 
                onClick={() => { setSearchTerm(''); setCategory(''); }}
                style={{ marginTop: '16px' }}
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {!loading && experts.length > 0 && pagination.totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
              <button 
                className="page-btn"
                disabled={pagination.currentPage === 1}
                onClick={() => handlePageChange(pagination.currentPage - 1)}
              >
                Prev
              </button>
              
              <div style={{ display: 'flex', gap: '4px' }}>
                {[...Array(pagination.totalPages)].map((_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      className={`page-btn ${pagination.currentPage === page ? 'page-btn--active' : ''}`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              <button 
                className="page-btn"
                disabled={pagination.currentPage === pagination.totalPages}
                onClick={() => handlePageChange(pagination.currentPage + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ExpertListing;
