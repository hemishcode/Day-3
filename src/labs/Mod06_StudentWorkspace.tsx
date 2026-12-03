import React, { useState, useEffect, useCallback } from 'react';

interface Book {
  id: number;
  title: string;
  author: string;
  available: boolean;
}

interface Club {
  id: number;
  name: string;
  category: string;
  members: number;
}

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string;
  refetch: () => void;
}

const BOOKS_DATA: Book[] = [
  { id: 1, title: 'TypeScript Handbook', author: 'Anders Hejlsberg', available: true },
  { id: 2, title: 'React Patterns', author: 'Lydia Hallie', available: true },
  { id: 3, title: 'Distributed Systems', author: 'Martin Kleppmann', available: false },
];

const CLUBS_DATA: Club[] = [
  { id: 1, name: 'Code & Systems Club', category: 'Engineering', members: 120 },
  { id: 2, name: 'AI & Robotics Society', category: 'Research', members: 85 },
  { id: 3, name: 'Campus Design Guild', category: 'Design', members: 64 },
];

function mockFetchByUrl<T>(url: string): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url === '/api/books') {
        resolve(BOOKS_DATA as unknown as T);
      } else if (url === '/api/clubs') {
        resolve(CLUBS_DATA as unknown as T);
      } else {
        reject(new Error(`❌ Error: Route "${url}" not found`));
      }
    }, 400);
  });
}

// Step 1: Reusable custom hook with data, loading, error + useEffect (400ms delay) + refetch
function useFetch<T>(url: string): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [attempt, setAttempt] = useState<number>(0);

  const refetch = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError('');

      try {
        const result = await mockFetchByUrl<T>(url);
        if (!cancelled) {
          setData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : '❌ Error loading data');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [url, attempt]);

  return { data, loading, error, refetch };
}

export const Mod06_StudentWorkspace: React.FC = () => {
  // Step 2: Call useFetch in both widgets
  const books = useFetch<Book[]>('/api/books');
  const clubs = useFetch<Club[]>('/api/clubs');

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '16px',
        padding: '16px',
        border: '1px solid #cbd5e1',
        borderRadius: '14px',
        backgroundColor: '#f8fafc',
      }}
    >
      {/* Widget 1: /api/books */}
      <div
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid #cbd5e1',
          borderRadius: '12px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#0f172a' }}>
              📚 Books
            </h3>
            <code style={{ fontSize: '12px', color: '#2563eb' }}>/api/books</code>
          </div>

          {/* Step 4: Refetch button */}
          <button
            type="button"
            onClick={books.refetch}
            disabled={books.loading}
            style={{
              padding: '7px 12px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: books.loading ? '#93c5fd' : '#2563eb',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '12.5px',
              cursor: books.loading ? 'not-allowed' : 'pointer',
            }}
          >
            🔄 Refetch
          </button>
        </div>

        {/* Step 3: Loading / Error / Success */}
        {books.loading ? (
          <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#2563eb' }}>
            ⏳ Loading...
          </div>
        ) : books.error ? (
          <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#dc2626' }}>
            {books.error.startsWith('❌') ? books.error : `❌ ${books.error}`}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {(books.data ?? []).map((book) => (
              <div
                key={book.id}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  backgroundColor: '#f8fafc',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#0f172a' }}>
                  {book.title}
                </div>
                <div style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>
                  {book.author} •{' '}
                  <strong style={{ color: book.available ? '#15803d' : '#b91c1c' }}>
                    {book.available ? 'Available' : 'Borrowed'}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Widget 2: /api/clubs */}
      <div
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid #cbd5e1',
          borderRadius: '12px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#0f172a' }}>
              🏛️ Clubs
            </h3>
            <code style={{ fontSize: '12px', color: '#7c3aed' }}>/api/clubs</code>
          </div>

          {/* Step 4: Refetch button */}
          <button
            type="button"
            onClick={clubs.refetch}
            disabled={clubs.loading}
            style={{
              padding: '7px 12px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: clubs.loading ? '#c4b5fd' : '#7c3aed',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '12.5px',
              cursor: clubs.loading ? 'not-allowed' : 'pointer',
            }}
          >
            🔄 Refetch
          </button>
        </div>

        {/* Step 3: Loading / Error / Success */}
        {clubs.loading ? (
          <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#7c3aed' }}>
            ⏳ Loading...
          </div>
        ) : clubs.error ? (
          <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#dc2626' }}>
            {clubs.error.startsWith('❌') ? clubs.error : `❌ ${clubs.error}`}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {(clubs.data ?? []).map((club) => (
              <div
                key={club.id}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '10px 12px',
                  backgroundColor: '#f8fafc',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#0f172a' }}>
                  {club.name}
                </div>
                <div style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>
                  {club.category} • <strong>{club.members} members</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Mod06_StudentWorkspace;