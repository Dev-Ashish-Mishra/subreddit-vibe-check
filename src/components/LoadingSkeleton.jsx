import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Overview Grid Skeletons */}
      <div className="overview-grid">
        <div className="card" style={{ height: '320px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          <div className="skeleton" style={{ width: '160px', height: '160px', borderRadius: '50%' }} />
          <div className="skeleton" style={{ width: '120px', height: '24px' }} />
          <div className="skeleton" style={{ width: '220px', height: '16px' }} />
        </div>

        <div className="card" style={{ height: '320px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="skeleton" style={{ width: '180px', height: '24px' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            <div className="skeleton" style={{ height: '90px' }} />
            <div className="skeleton" style={{ height: '90px' }} />
            <div className="skeleton" style={{ height: '90px' }} />
          </div>
          <div className="skeleton" style={{ height: '16px' }} />
          <div className="skeleton" style={{ height: '40px' }} />
        </div>
      </div>

      {/* Post Skeletons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="card" style={{ height: '76px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div className="skeleton" style={{ width: '32px', height: '20px' }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="skeleton" style={{ width: '70%', height: '18px' }} />
              <div className="skeleton" style={{ width: '30%', height: '12px' }} />
            </div>
            <div className="skeleton" style={{ width: '90px', height: '32px', borderRadius: '9999px' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
