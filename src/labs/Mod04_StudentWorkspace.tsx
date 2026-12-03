import React, { useState, useEffect } from 'react';

interface Bus {
  id: number;
  route: string;
  status: string;
  eta?: string;
}

const fakeFetchBuses = (shouldFail: boolean): Promise<Bus[]> =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Server offline!'));
      } else {
        resolve([
          { id: 1, route: 'Route 101 • Campus → Rajajinagar', status: 'On Time', eta: '6 mins' },
          { id: 2, route: 'Route 204 • Campus → Majestic / KSR', status: 'En Route', eta: '14 mins' },
          { id: 3, route: 'Route 309 • Campus → Bannerghatta Rd', status: 'Delayed (5m)', eta: '19 mins' },
        ]);
      }
    }, 500);
  });

export const Mod04_StudentWorkspace: React.FC = () => {
  // Step 1: Required states
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Extra polish states
  const [logs, setLogs] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<'All' | 'On Time' | 'En Route' | 'Delayed'>('All');
  const [lastUpdated, setLastUpdated] = useState<string>('Never');

  // Step 2: Async fetcher using async/await + try/catch/finally
  const fetchBuses = async (shouldFail = false) => {
    setLoading(true);
    setError('');
    setLogs([`1. Calling fetchBuses(shouldFail=${shouldFail})...`]);

    try {
      const data = await fakeFetchBuses(shouldFail);
      setBuses(data);
      setLastUpdated(new Date().toLocaleTimeString());
      setLogs((prev) => [...prev, `2. Resolved ${data.length} buses successfully.`]);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Server offline!';
      setError(message);
      setLogs((prev) => [...prev, `❌ Caught in catch(): ${message}`]);
    } finally {
      setLoading(false);
      setLogs((prev) => [...prev, '3. finally() set loading = false.']);
    }
  };

  // Step 3: Run once on initial mount
  useEffect(() => {
    fetchBuses(false);
  }, []);

  const filteredBuses = buses.filter((bus) => {
    if (statusFilter === 'All') return true;
    return bus.status.startsWith(statusFilter);
  });

  const getBadgeStyle = (status: string): React.CSSProperties => {
    if (status.startsWith('Delayed')) {
      return { backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d' };
    }
    if (status.startsWith('En Route')) {
      return { backgroundColor: '#dbeafe', color: '#1e40af', border: '1px solid #93c5fd' };
    }
    return { backgroundColor: '#dcfce7', color: '#166534', border: '1px solid #86efac' };
  };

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
      {/* Header Bar */}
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
            🚌 College Bus Status Fetcher
          </h3>
          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
            Last sync: <strong>{lastUpdated}</strong> • Active routes: <strong>{buses.length}</strong>
          </div>
        </div>

        <span
          style={{
            fontSize: '12px',
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: '999px',
            backgroundColor: loading ? '#dbeafe' : error ? '#fee2e2' : '#f1f5f9',
            color: loading ? '#1d4ed8' : error ? '#b91c1c' : '#334155',
          }}
        >
          {loading ? '⏳ Loading...' : error ? '⚠️ Error' : '✅ Ready'}
        </span>
      </div>

      {/* Step 4: Action Buttons + Filter Pills */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '14px',
        }}
      >
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => fetchBuses(false)}
            disabled={loading}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: loading ? '#93c5fd' : '#2563eb',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '13px',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            🔄 Refresh Buses
          </button>

          <button
            type="button"
            onClick={() => fetchBuses(true)}
            disabled={loading}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              border: '1px solid #fca5a5',
              backgroundColor: '#fef2f2',
              color: '#b91c1c',
              fontWeight: 700,
              fontSize: '13px',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            💥 Test Error (500)
          </button>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(['All', 'On Time', 'En Route', 'Delayed'] as const).map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                style={{
                  padding: '6px 11px',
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
      </div>

      {/* Main Content + Lifecycle Log */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '14px',
        }}
      >
        <div
          style={{
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            padding: '14px',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 800, color: '#475569', marginBottom: '10px' }}>
            BUS ROUTES ({filteredBuses.length})
          </div>

          {loading ? (
            <div
              style={{
                padding: '18px',
                borderRadius: '8px',
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                color: '#1d4ed8',
                fontWeight: 700,
                fontSize: '13.5px',
              }}
            >
              ⏳ Loading bus schedules (500ms)...
            </div>
          ) : error ? (
            <div
              style={{
                padding: '16px',
                borderRadius: '8px',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#991b1b',
              }}
            >
              <div style={{ fontWeight: 800, marginBottom: '6px' }}>❌ {error}</div>
              <button
                type="button"
                onClick={() => fetchBuses(false)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '7px',
                  border: 'none',
                  backgroundColor: '#dc2626',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Try Again
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {filteredBuses.map((bus) => (
                <div
                  key={bus.id}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#0f172a' }}>
                      {bus.route}
                    </div>
                    {bus.eta && (
                      <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
                        Estimated arrival: <strong>{bus.eta}</strong>
                      </div>
                    )}
                  </div>

                  <span
                    style={{
                      ...getBadgeStyle(bus.status),
                      fontSize: '11.5px',
                      fontWeight: 800,
                      padding: '3px 9px',
                      borderRadius: '999px',
                    }}
                  >
                    {bus.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            backgroundColor: '#0f172a',
            color: '#e2e8f0',
            borderRadius: '10px',
            padding: '14px',
            fontFamily: 'Consolas, monospace',
            fontSize: '12.5px',
          }}
        >
          <div style={{ color: '#38bdf8', fontWeight: 800, marginBottom: '8px' }}>
            ASYNC LIFECYCLE LOG
          </div>
          {logs.map((entry, idx) => (
            <div
              key={idx}
              style={{
                marginBottom: '5px',
                color: entry.startsWith('❌') ? '#fca5a5' : '#e2e8f0',
              }}
            >
              {entry}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Mod04_StudentWorkspace;