import React, { useState } from 'react';

type UiStatus = 'loading' | 'empty' | 'error' | 'success';

interface Scholarship {
  id: number;
  title: string;
  provider: string;
  amount: string;
  deadline: string;
  eligibility: string;
}

const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 1,
    title: 'Merit & STEM Excellence Grant',
    provider: 'Karnataka Higher Ed Trust',
    amount: '₹50,000/yr',
    deadline: 'Dec 20, 2026',
    eligibility: 'CGPA ≥ 8.0 • UG Engineering',
  },
  {
    id: 2,
    title: 'First-Gen Innovator Fellowship',
    provider: 'Bengaluru Tech Foundation',
    amount: '₹75,000',
    deadline: 'Jan 10, 2027',
    eligibility: 'First-generation college student',
  },
  {
    id: 3,
    title: 'Open-Source & Hackathon Stipend',
    provider: 'Developer Guild India',
    amount: '₹30,000',
    deadline: 'Jan 25, 2027',
    eligibility: 'Active student project portfolio',
  },
];

export const Mod05_StudentWorkspace: React.FC = () => {
  // Step 1: Single status state prevents two states from rendering together
  const [status, setStatus] = useState<UiStatus>('success');
  const [savedIds, setSavedIds] = useState<number[]>([1]);
  const [trackFilter, setTrackFilter] = useState<'All' | 'Saved'>('All');

  const triggerLoadingThenSuccess = () => {
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  const toggleSaved = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleScholarships =
    trackFilter === 'Saved'
      ? SCHOLARSHIPS.filter((s) => savedIds.includes(s.id))
      : SCHOLARSHIPS;

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '14px',
        padding: '18px',
        backgroundColor: '#ffffff',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
      }}
    >
      {/* Header & Status Indicator */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '14px',
          paddingBottom: '12px',
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        <div>
          <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 800, color: '#0f172a' }}>
            🎓 Scholarship Notice Viewer
          </h3>
          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
            Saved bookmarks: <strong>{savedIds.length}</strong> • Active state:{' '}
            <code style={{ fontWeight: 700, color: '#2563eb' }}>{status}</code>
          </div>
        </div>

        {status === 'success' && (
          <div style={{ display: 'flex', gap: '6px' }}>
            {(['All', 'Saved'] as const).map((tab) => {
              const active = trackFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTrackFilter(tab)}
                  style={{
                    padding: '5px 11px',
                    borderRadius: '7px',
                    border: active ? '1px solid #2563eb' : '1px solid #cbd5e1',
                    backgroundColor: active ? '#eff6ff' : '#ffffff',
                    color: active ? '#1d4ed8' : '#475569',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Step 2: 4 State Test Buttons */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <button
          type="button"
          onClick={() => setStatus('loading')}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: status === 'loading' ? '#2563eb' : '#f8fafc',
            color: status === 'loading' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          ⏳ Loading
        </button>

        <button
          type="button"
          onClick={() => setStatus('empty')}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: status === 'empty' ? '#7c3aed' : '#f8fafc',
            color: status === 'empty' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          📭 Empty
        </button>

        <button
          type="button"
          onClick={() => setStatus('error')}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid #fca5a5',
            backgroundColor: status === 'error' ? '#dc2626' : '#fef2f2',
            color: status === 'error' ? '#ffffff' : '#b91c1c',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          ❌ Error
        </button>

        <button
          type="button"
          onClick={triggerLoadingThenSuccess}
          style={{
            padding: '7px 14px',
            borderRadius: '8px',
            border: '1px solid #86efac',
            backgroundColor: status === 'success' ? '#16a34a' : '#f0fdf4',
            color: status === 'success' ? '#ffffff' : '#15803d',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          ✅ Success
        </button>
      </div>

      {/* Step 3 & 4: Mutually Exclusive UI States */}
      {status === 'loading' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '12px',
          }}
        >
          {[1, 2, 3].map((box) => (
            <div
              key={box}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '14px',
                backgroundColor: '#f8fafc',
              }}
            >
              <div
                style={{
                  height: '12px',
                  width: '45%',
                  backgroundColor: '#cbd5e1',
                  borderRadius: '4px',
                  marginBottom: '10px',
                }}
              />
              <div
                style={{
                  height: '15px',
                  width: '85%',
                  backgroundColor: '#cbd5e1',
                  borderRadius: '4px',
                  marginBottom: '8px',
                }}
              />
              <div
                style={{
                  height: '12px',
                  width: '65%',
                  backgroundColor: '#e2e8f0',
                  borderRadius: '4px',
                  marginBottom: '8px',
                }}
              />
              <div
                style={{
                  height: '12px',
                  width: '40%',
                  backgroundColor: '#e2e8f0',
                  borderRadius: '4px',
                }}
              />
            </div>
          ))}
        </div>
      )}

      {status === 'empty' && (
        <div
          style={{
            textAlign: 'center',
            padding: '28px',
            backgroundColor: '#f8fafc',
            border: '1px dashed #cbd5e1',
            borderRadius: '10px',
          }}
        >
          <div style={{ fontSize: '28px', marginBottom: '6px' }}>📭</div>
          <h4 style={{ margin: '0 0 6px 0', color: '#0f172a' }}>
            No Scholarships Available Right Now
          </h4>
          <p style={{ margin: '0 0 14px 0', fontSize: '13.5px', color: '#475569' }}>
            New student grant notices are published weekly. Check again or load available listings.
          </p>
          <button
            type="button"
            onClick={triggerLoadingThenSuccess}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#2563eb',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            🔄 Reload Scholarships
          </button>
        </div>
      )}

      {status === 'error' && (
        <div
          style={{
            textAlign: 'center',
            padding: '28px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '10px',
          }}
        >
          <div style={{ fontSize: '28px', marginBottom: '6px' }}>⚠️</div>
          <h4 style={{ margin: '0 0 6px 0', color: '#991b1b' }}>
            Failed to Load Scholarship Notices
          </h4>
          <p style={{ margin: '0 0 14px 0', fontSize: '13.5px', color: '#7f1d1d' }}>
            Server timed out while fetching scholarship records. Click Retry to load again.
          </p>
          <button
            type="button"
            onClick={triggerLoadingThenSuccess}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#dc2626',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            🔄 Retry
          </button>
        </div>
      )}

      {status === 'success' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '12px',
          }}
        >
          {visibleScholarships.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <div
                key={item.id}
                style={{
                  border: '1px solid #bbf7d0',
                  borderRadius: '10px',
                  padding: '14px',
                  backgroundColor: '#f0fdf4',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#15803d' }}>
                      OPEN • DUE {item.deadline}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSaved(item.id)}
                      style={{
                        padding: '2px 8px',
                        borderRadius: '999px',
                        border: '1px solid #86efac',
                        backgroundColor: isSaved ? '#16a34a' : '#ffffff',
                        color: isSaved ? '#ffffff' : '#15803d',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {isSaved ? '★ Saved' : '☆ Save'}
                    </button>
                  </div>

                  <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#475569', marginTop: '2px' }}>
                    {item.provider}
                  </div>
                  <div style={{ fontSize: '12px', color: '#334155', marginTop: '6px' }}>
                    {item.eligibility}
                  </div>
                </div>

                <div
                  style={{
                    fontSize: '14px',
                    fontWeight: 800,
                    color: '#15803d',
                    borderTop: '1px dashed #86efac',
                    paddingTop: '8px',
                  }}
                >
                  Award: {item.amount}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Mod05_StudentWorkspace;