import React, { useState, useEffect } from 'react';

type BookStatus = 'available' | 'borrowed';

interface Book {
  id: number;
  title: string;
  author: string;
  callNumber: string;
  dueDate: string;
  status: BookStatus;
  summary: string;
}

interface BadgeProps {
  variant: BookStatus;
  label?: string;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const BADGE_STYLES: Record<
  BookStatus,
  { container: React.CSSProperties; defaultText: string }
> = {
  available: {
    container: {
      backgroundColor: '#dcfce7',
      color: '#166534',
      border: '1px solid #86efac',
    },
    defaultText: 'Available',
  },
  borrowed: {
    container: {
      backgroundColor: '#fef3c7',
      color: '#92400e',
      border: '1px solid #fcd34d',
    },
    defaultText: 'Borrowed',
  },
};

const BOOKS: Book[] = [
  {
    id: 1,
    title: 'Clean Architecture',
    author: 'Robert C. Martin',
    callNumber: 'CS-402-A',
    dueDate: 'Dec 18, 2026',
    status: 'available',
    summary: 'Practical guide to decoupling business logic, UI components, and external frameworks.',
  },
  {
    id: 2,
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    callNumber: 'CS-510-B',
    dueDate: 'Dec 10, 2026',
    status: 'borrowed',
    summary: 'Deep dive into replication, partitioning, consistency, stream processing, and batch systems.',
  },
  {
    id: 3,
    title: 'TypeScript in 50 Lessons',
    author: 'Stefan Baumgartner',
    callNumber: 'CS-215-C',
    dueDate: 'Dec 22, 2026',
    status: 'available',
    summary: 'Focused patterns for type narrowing, generics, union types, and safer React codebases.',
  },
];

// Step 1: Reusable <Badge /> component backed by a style dictionary
export const Badge: React.FC<BadgeProps> = ({ variant, label }) => {
  const config = BADGE_STYLES[variant];
  return (
    <span
      style={{
        ...config.container,
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 10px',
        borderRadius: '999px',
        fontSize: '11.5px',
        fontWeight: 800,
        letterSpacing: '0.02em',
      }}
    >
      {label ?? config.defaultText}
    </span>
  );
};

// Step 3: Reusable <Modal /> component with backdrop click, Close button, and Escape key support
export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(2px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        zIndex: 50,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '460px',
          backgroundColor: '#ffffff',
          borderRadius: '14px',
          border: '1px solid #cbd5e1',
          boxShadow: '0 20px 50px rgba(15, 23, 42, 0.3)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '12px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 800 }}>{title}</h4>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '5px 10px',
              borderRadius: '7px',
              border: '1px solid #334155',
              backgroundColor: '#1e293b',
              color: '#f8fafc',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Close
          </button>
        </div>

        <div style={{ padding: '16px' }}>{children}</div>
      </div>
    </div>
  );
};

export const Mod09_StudentWorkspace: React.FC = () => {
  const [books, setBooks] = useState<Book[]>(BOOKS);
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | BookStatus>('all');
  const [lastActionNote, setLastActionNote] = useState<string>(
    'Click "Borrow Details" on any book card or press Esc to close the modal.'
  );

  const selectedBook = books.find((b) => b.id === selectedBookId) ?? null;

  const visibleBooks =
    statusFilter === 'all' ? books : books.filter((b) => b.status === statusFilter);

  const handleToggleBorrowStatus = (bookId: number) => {
    setBooks((prev) =>
      prev.map((book) => {
        if (book.id !== bookId) return book;
        const nextStatus: BookStatus = book.status === 'available' ? 'borrowed' : 'available';
        setLastActionNote(
          `${nextStatus === 'borrowed' ? 'Borrowed' : 'Returned'} "${book.title}".`
        );
        return { ...book, status: nextStatus };
      })
    );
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
      {/* Top Bar */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          borderRadius: '10px',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '14px',
        }}
      >
        <div>
          <div style={{ fontSize: '16px', fontWeight: 800 }}>📚 Library Book Borrow</div>
          <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
            {lastActionNote}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          {(['all', 'available', 'borrowed'] as const).map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                style={{
                  padding: '6px 11px',
                  borderRadius: '8px',
                  border: active ? '1px solid #60a5fa' : '1px solid #334155',
                  backgroundColor: active ? '#2563eb' : '#1e293b',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Book Cards with <Badge /> and "Borrow Details" Button */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '12px',
        }}
      >
        {visibleBooks.map((book) => (
          <div
            key={book.id}
            style={{
              backgroundColor: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '8px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Consolas, monospace',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: '#475569',
                  }}
                >
                  {book.callNumber}
                </span>
                <Badge variant={book.status} />
              </div>

              <h3 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>
                {book.title}
              </h3>
              <div style={{ fontSize: '12.5px', color: '#475569', marginBottom: '8px' }}>
                by <strong>{book.author}</strong>
              </div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>
                Due / Return Date: <strong>{book.dueDate}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedBookId(book.id);
                setLastActionNote(`Opened details modal for "${book.title}".`);
              }}
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '12.5px',
                cursor: 'pointer',
              }}
            >
              Borrow Details
            </button>
          </div>
        ))}
      </div>

      {/* Step 4: Modal for Inspected Book */}
      <Modal
        isOpen={selectedBook !== null}
        onClose={() => setSelectedBookId(null)}
        title={selectedBook ? `📖 ${selectedBook.title}` : 'Book Details'}
      >
        {selectedBook && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span style={{ fontSize: '13px', color: '#475569' }}>
                Author: <strong>{selectedBook.author}</strong>
              </span>
              <Badge variant={selectedBook.status} />
            </div>

            <p style={{ margin: 0, fontSize: '13.5px', color: '#334155', lineHeight: 1.5 }}>
              {selectedBook.summary}
            </p>

            <div
              style={{
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                padding: '10px 12px',
                fontSize: '12.5px',
                color: '#334155',
              }}
            >
              <div>
                Call No: <code style={{ fontWeight: 700 }}>{selectedBook.callNumber}</code>
              </div>
              <div style={{ marginTop: '4px' }}>
                Due Date: <strong>{selectedBook.dueDate}</strong>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '10px',
                paddingTop: '6px',
              }}
            >
              <button
                type="button"
                onClick={() => handleToggleBorrowStatus(selectedBook.id)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: selectedBook.status === 'available' ? '#16a34a' : '#d97706',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                }}
              >
                {selectedBook.status === 'available' ? 'Borrow This Book' : 'Mark as Returned'}
              </button>

              <button
                type="button"
                onClick={() => setSelectedBookId(null)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  color: '#0f172a',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Mod09_StudentWorkspace;