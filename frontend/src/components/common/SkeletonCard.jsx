const SkeletonCard = () => {
  return (
    <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', height: '240px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div className="skeleton" style={{ width: '70px', height: '70px', borderRadius: '50%' }}></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1 }}>
          <div className="skeleton" style={{ height: '20px', width: '70%', borderRadius: '4px' }}></div>
          <div className="skeleton" style={{ height: '16px', width: '40%', borderRadius: '4px' }}></div>
          <div className="skeleton" style={{ height: '14px', width: '50%', borderRadius: '4px' }}></div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1 }}>
        <div className="skeleton" style={{ height: '14px', width: '100%', borderRadius: '4px' }}></div>
        <div className="skeleton" style={{ height: '14px', width: '100%', borderRadius: '4px' }}></div>
        <div className="skeleton" style={{ height: '14px', width: '80%', borderRadius: '4px' }}></div>
      </div>
      <div className="skeleton" style={{ height: '40px', width: '100%', borderRadius: '8px', marginTop: 'auto' }}></div>
    </div>
  );
};

export default SkeletonCard;
