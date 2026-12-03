import React, { useState, useEffect, useMemo } from 'react';

// ============================================================================
// DAY 3 • MODULE 03 STUDENT WORKSPACE — LIBRARY ADMIN FRAME (<AdminLayout />)
// ============================================================================

export type AdminTab = 'index' | 'books' | 'members';

interface Book {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: 'Systems' | 'Algorithms' | 'Architecture' | 'AI & Data' | 'Frontend';
  shelf: string;
  totalCopies: number;
  availableCopies: number;
  rating: number;
  accent: string;
  year: number;
}

interface Member {
  id: string;
  code: string;
  name: string;
  department: string;
  tier: 'UG Scholar' | 'PG Fellow' | 'Faculty';
  email: string;
  fineBalance: number;
  maxQuota: number;
  status: 'active' | 'overdue' | 'suspended';
  joined: string;
}

interface LoanRecord {
  id: string;
  bookId: string;
  memberId: string;
  issuedAt: string;
  dueDate: string;
  returned: boolean;
  overdue: boolean;
}

interface ActivityItem {
  id: string;
  timestamp: string;
  type: 'issue' | 'return' | 'catalog' | 'member' | 'fine';
  message: string;
  route: AdminTab;
}

interface ToastState {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'warning';
}

// ============================================================================
// INITIAL SEED DATA
// ============================================================================

const INITIAL_BOOKS: Book[] = [
  {
    id: 'b1',
    isbn: '978-0132350884',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Architecture',
    shelf: 'AR-104',
    totalCopies: 6,
    availableCopies: 4,
    rating: 4.9,
    accent: '#2563eb',
    year: 2008
  },
  {
    id: 'b2',
    isbn: '978-1449373320',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'Systems',
    shelf: 'SY-201',
    totalCopies: 5,
    availableCopies: 2,
    rating: 5.0,
    accent: '#7c3aed',
    year: 2017
  },
  {
    id: 'b3',
    isbn: '978-0262046305',
    title: 'Introduction to Algorithms',
    author: 'Cormen, Leiserson & Rivest',
    category: 'Algorithms',
    shelf: 'AL-012',
    totalCopies: 8,
    availableCopies: 5,
    rating: 4.8,
    accent: '#059669',
    year: 2022
  },
  {
    id: 'b4',
    isbn: '978-1098156152',
    title: 'Fluent React',
    author: 'Tejas Kumar',
    category: 'Frontend',
    shelf: 'FE-308',
    totalCopies: 4,
    availableCopies: 0,
    rating: 4.7,
    accent: '#0284c7',
    year: 2024
  },
  {
    id: 'b5',
    isbn: '978-1492032649',
    title: 'Hands-On Machine Learning',
    author: 'Aurélien Géron',
    category: 'AI & Data',
    shelf: 'AI-115',
    totalCopies: 5,
    availableCopies: 3,
    rating: 4.9,
    accent: '#db2777',
    year: 2023
  },
  {
    id: 'b6',
    isbn: '978-0134685991',
    title: 'Effective TypeScript',
    author: 'Dan Vanderkam',
    category: 'Frontend',
    shelf: 'FE-119',
    totalCopies: 4,
    availableCopies: 3,
    rating: 4.8,
    accent: '#d97706',
    year: 2024
  }
];

const INITIAL_MEMBERS: Member[] = [
  {
    id: 'm1',
    code: 'LIB-2401',
    name: 'Aarav Sharma',
    department: 'CSE',
    tier: 'UG Scholar',
    email: 'aarav.s@sjbit.edu',
    fineBalance: 0,
    maxQuota: 4,
    status: 'active',
    joined: 'Aug 2024'
  },
  {
    id: 'm2',
    code: 'LIB-2318',
    name: 'Priya Nair',
    department: 'ISE',
    tier: 'PG Fellow',
    email: 'priya.nair@sjbit.edu',
    fineBalance: 120,
    maxQuota: 6,
    status: 'overdue',
    joined: 'Jan 2024'
  },
  {
    id: 'm3',
    code: 'LIB-1094',
    name: 'Dr. Vikram Rao',
    department: 'AI & ML',
    tier: 'Faculty',
    email: 'v.rao@sjbit.edu',
    fineBalance: 0,
    maxQuota: 10,
    status: 'active',
    joined: 'Jun 2022'
  },
  {
    id: 'm4',
    code: 'LIB-2452',
    name: 'Sneha Kulkarni',
    department: 'ECE',
    tier: 'UG Scholar',
    email: 'sneha.k@sjbit.edu',
    fineBalance: 60,
    maxQuota: 4,
    status: 'overdue',
    joined: 'Sep 2024'
  },
  {
    id: 'm5',
    code: 'LIB-2289',
    name: 'Rohan Deshmukh',
    department: 'CSE',
    tier: 'UG Scholar',
    email: 'rohan.d@sjbit.edu',
    fineBalance: 180,
    maxQuota: 4,
    status: 'suspended',
    joined: 'Jul 2023'
  }
];

const INITIAL_LOANS: LoanRecord[] = [
  { id: 'l1', bookId: 'b2', memberId: 'm2', issuedAt: 'Nov 14', dueDate: 'Nov 28', returned: false, overdue: true },
  { id: 'l2', bookId: 'b4', memberId: 'm1', issuedAt: 'Nov 24', dueDate: 'Dec 08', returned: false, overdue: false },
  { id: 'l3', bookId: 'b4', memberId: 'm4', issuedAt: 'Nov 12', dueDate: 'Nov 26', returned: false, overdue: true },
  { id: 'l4', bookId: 'b4', memberId: 'm3', issuedAt: 'Nov 26', dueDate: 'Dec 15', returned: false, overdue: false },
  { id: 'l5', bookId: 'b4', memberId: 'm2', issuedAt: 'Nov 27', dueDate: 'Dec 11', returned: false, overdue: false },
  { id: 'l6', bookId: 'b1', memberId: 'm3', issuedAt: 'Nov 29', dueDate: 'Dec 18', returned: false, overdue: false },
  { id: 'l7', bookId: 'b2', memberId: 'm1', issuedAt: 'Nov 30', dueDate: 'Dec 14', returned: false, overdue: false }
];

const INITIAL_ACTIVITIES: ActivityItem[] = [
  { id: 'a1', timestamp: '10:12 AM', type: 'issue', message: 'Issued "Designing Data-Intensive Applications" to Aarav Sharma', route: 'books' },
  { id: 'a2', timestamp: '09:48 AM', type: 'fine', message: 'Overdue alert flagged for Priya Nair (₹120 pending)', route: 'members' },
  { id: 'a3', timestamp: '09:15 AM', type: 'catalog', message: 'Restocked "Effective TypeScript" (+2 copies) at FE-119', route: 'books' },
  { id: 'a4', timestamp: 'Yesterday', type: 'return', message: 'Dr. Vikram Rao returned "Introduction to Algorithms"', route: 'members' }
];

const WEEKLY_CIRCULATION = [
  { day: 'Mon', issued: 14, returned: 11 },
  { day: 'Tue', issued: 19, returned: 15 },
  { day: 'Wed', issued: 16, returned: 18 },
  { day: 'Thu', issued: 24, returned: 17 },
  { day: 'Fri', issued: 21, returned: 22 },
  { day: 'Sat', issued: 12, returned: 14 },
  { day: 'Today', issued: 9, returned: 6 }
];

// ============================================================================
// CRISP VECTOR ICONS (Zero External Dependencies)
// ============================================================================

const Icon: React.FC<{
  name:
    | 'overview'
    | 'books'
    | 'members'
    | 'lock'
    | 'copy'
    | 'check'
    | 'sidebar'
    | 'search'
    | 'plus'
    | 'spark'
    | 'alert'
    | 'clock'
    | 'sun'
    | 'moon'
    | 'arrowRight'
    | 'close'
    | 'return';
  size?: number;
}> = ({ name, size = 16 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    style: { flexShrink: 0 }
  };

  switch (name) {
    case 'overview':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="9" rx="1.5" />
          <rect x="14" y="3" width="7" height="5" rx="1.5" />
          <rect x="14" y="12" width="7" height="9" rx="1.5" />
          <rect x="3" y="16" width="7" height="5" rx="1.5" />
        </svg>
      );
    case 'books':
      return (
        <svg {...common}>
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          <path d="M8 7h6" />
          <path d="M8 11h4" />
        </svg>
      );
    case 'members':
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...common}>
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...common}>
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case 'sidebar':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 3v18" />
        </svg>
      );
    case 'search':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...common}>
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
      );
    case 'spark':
      return (
        <svg {...common}>
          <path d="M12 3l1.9 5.8L20 10.5l-5.2 3.3L16.5 20 12 16.5 7.5 20l1.7-6.2L4 10.5l6.1-1.7Z" />
        </svg>
      );
    case 'alert':
      return (
        <svg {...common}>
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...common}>
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg {...common}>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      );
    case 'return':
      return (
        <svg {...common}>
          <polyline points="9 14 4 9 9 4" />
          <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
        </svg>
      );
  }
};

// ============================================================================
// STEP 1 & 2: REUSABLE <AdminLayout /> OUTER FRAME WITH <Outlet /> SLOT
// ============================================================================

export interface AdminLayoutProps {
  activeTab: AdminTab;
  onSelect: (tab: AdminTab) => void;
  children: React.ReactNode;
  badges?: Partial<Record<AdminTab, string | number>>;
  themeMode?: 'light' | 'slate';
  onToggleTheme?: () => void;
}

const ROUTE_META: Record<AdminTab, { url: string; label: string; subtitle: string }> = {
  index: {
    url: '/admin',
    label: 'Overview',
    subtitle: 'Executive telemetry, circulation velocity & audit stream'
  },
  books: {
    url: '/admin/books',
    label: 'Books',
    subtitle: 'Inventory catalog, shelf locations & copy circulation'
  },
  members: {
    url: '/admin/members',
    label: 'Members',
    subtitle: 'Patron directory, active loans & fine settlement'
  }
};

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activeTab,
  onSelect,
  children,
  badges,
  themeMode = 'light',
  onToggleTheme
}) => {
  // Persistent Sidebar State (proves Outer Frame stays mounted when {children} swaps!)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [deskMemo, setDeskMemo] = useState('Check overdue copies before 4 PM');
  const [shiftTasks, setShiftTasks] = useState([
    { id: 't1', label: 'Verify shelf FE-308 returns', done: true },
    { id: 't2', label: 'Send overdue reminders', done: false }
  ]);
  const [routeSwitchCount, setRouteSwitchCount] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleNavClick = (tab: AdminTab) => {
    if (tab !== activeTab) {
      setRouteSwitchCount((c) => c + 1);
    }
    onSelect(tab);
  };

  const handleCopyUrl = () => {
    const fullUrl = `https://library.sjbit.edu${ROUTE_META[activeTab].url}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullUrl).catch(() => undefined);
    }
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 1600);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const isDark = themeMode === 'slate';
  const currentMeta = ROUTE_META[activeTab];

  const navItems: Array<{ id: AdminTab; label: string; icon: 'overview' | 'books' | 'members'; hint: string }> = [
    { id: 'index', label: 'Overview', icon: 'overview', hint: 'Index Route' },
    { id: 'books', label: 'Books', icon: 'books', hint: 'Catalog' },
    { id: 'members', label: 'Members', icon: 'members', hint: 'Patrons' }
  ];

  return (
    <div
      style={{
        border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
        borderRadius: '16px',
        overflow: 'hidden',
        backgroundColor: isDark ? '#0f172a' : '#ffffff',
        boxShadow: '0 18px 42px -16px rgba(15, 23, 42, 0.22)',
        transition: 'background-color 0.25s ease, border-color 0.25s ease'
      }}
    >
      <style>{`
        @keyframes mod03OutletFade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .mod03-outlet-enter {
          animation: mod03OutletFade 0.22s ease-out;
        }
        .mod03-hover-lift {
          transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
        }
        .mod03-hover-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px -8px rgba(15, 23, 42, 0.15);
        }
      `}</style>

      {/* ====================================================================
          TOP BAR (Always Visible Across All Child Routes)
         ==================================================================== */}
      <header
        style={{
          background: isDark
            ? 'linear-gradient(90deg, #020617 0%, #0f172a 100%)'
            : 'linear-gradient(90deg, #0f172a 0%, #1e293b 100%)',
          color: '#f8fafc',
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
          borderBottom: '1px solid #334155'
        }}
      >
        {/* Left: Sidebar Toggle + App Identity + Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={() => setSidebarCollapsed((v) => !v)}
            title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              border: '1px solid #334155',
              backgroundColor: '#1e293b',
              color: '#e2e8f0',
              cursor: 'pointer'
            }}
          >
            <Icon name="sidebar" size={15} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '13px',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.35)'
              }}
            >
              LC
            </div>
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 800, letterSpacing: '-0.01em', lineHeight: 1.1 }}>
                LibraCore <span style={{ color: '#60a5fa' }}>Admin</span>
              </div>
              <div style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 600 }}>
                &lt;AdminLayout /&gt; Persistent Shell
              </div>
            </div>
          </div>
        </div>

        {/* Center: Live Browser URL Bar */}
        <div
          style={{
            flex: '1 1 280px',
            maxWidth: '460px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            backgroundColor: '#020617',
            border: '1px solid #334155',
            borderRadius: '10px',
            padding: '5px 8px 5px 12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
            <span style={{ color: '#34d399', display: 'inline-flex' }}>
              <Icon name="lock" size={13} />
            </span>
            <div
              style={{
                fontFamily: "'JetBrains Mono', Consolas, monospace",
                fontSize: '12px',
                color: '#94a3b8',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            >
              library.sjbit.edu
              <strong style={{ color: '#fde047', fontWeight: 700 }}>{currentMeta.url}</strong>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyUrl}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              border: '1px solid #334155',
              backgroundColor: copiedUrl ? '#065f46' : '#1e293b',
              color: copiedUrl ? '#6ee7b7' : '#cbd5e1',
              borderRadius: '6px',
              padding: '3px 8px',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              flexShrink: 0
            }}
          >
            <Icon name={copiedUrl ? 'check' : 'copy'} size={11} />
            {copiedUrl ? 'Copied' : 'Copy'}
          </button>
        </div>

        {/* Right: Shell Telemetry & Theme Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '999px',
              padding: '4px 10px',
              fontSize: '11px',
              fontWeight: 700,
              color: '#cbd5e1'
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#22c55e',
                boxShadow: '0 0 8px #22c55e'
              }}
            />
            Shift {formatTimer(elapsedSec)} • {routeSwitchCount} swaps
          </div>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              title={isDark ? 'Switch to Light Workspace' : 'Switch to Slate Workspace'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                border: '1px solid #334155',
                backgroundColor: '#1e293b',
                color: '#f8fafc',
                borderRadius: '8px',
                padding: '6px 10px',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              <Icon name={isDark ? 'sun' : 'moon'} size={13} />
              {isDark ? 'Light' : 'Slate'}
            </button>
          )}
        </div>
      </header>

      {/* ====================================================================
          2-COLUMN NESTED SHELL: FIXED LEFT SIDEBAR + RIGHT <Outlet /> SLOT
         ==================================================================== */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: sidebarCollapsed ? '76px 1fr' : '256px 1fr',
          minHeight: '560px',
          transition: 'grid-template-columns 0.22s ease'
        }}
      >
        {/* PERSISTENT LEFT SIDEBAR */}
        <aside
          style={{
            backgroundColor: isDark ? '#0b1120' : '#f8fafc',
            borderRight: isDark ? '1px solid #1e293b' : '1px solid #e2e8f0',
            padding: sidebarCollapsed ? '14px 10px' : '16px 14px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px'
          }}
        >
          <div>
            {!sidebarCollapsed && (
              <div
                style={{
                  fontSize: '10.5px',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#64748b',
                  padding: '0 8px',
                  marginBottom: '8px'
                }}
              >
                Admin Routes
              </div>
            )}

            {/* 3 Primary Sidebar Navigation Buttons */}
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                const badge = badges?.[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    title={item.label}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: sidebarCollapsed ? 'center' : 'space-between',
                      gap: '10px',
                      padding: sidebarCollapsed ? '10px' : '10px 12px',
                      borderRadius: '10px',
                      border: isActive
                        ? '1px solid #3b82f6'
                        : isDark
                          ? '1px solid transparent'
                          : '1px solid transparent',
                      background: isActive
                        ? 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)'
                        : isDark
                          ? 'rgba(30, 41, 59, 0.45)'
                          : '#ffffff',
                      color: isActive ? '#ffffff' : isDark ? '#cbd5e1' : '#334155',
                      fontWeight: 700,
                      fontSize: '13.5px',
                      cursor: 'pointer',
                      boxShadow: isActive
                        ? '0 8px 18px -6px rgba(37, 99, 235, 0.55)'
                        : isDark
                          ? 'none'
                          : '0 1px 2px rgba(15, 23, 42, 0.05)',
                      transition: 'all 0.16s ease'
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                      <Icon name={item.icon} size={16} />
                      {!sidebarCollapsed && <span>{item.label}</span>}
                    </span>

                    {!sidebarCollapsed && badge !== undefined && (
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 800,
                          padding: '2px 7px',
                          borderRadius: '999px',
                          backgroundColor: isActive
                            ? 'rgba(255, 255, 255, 0.22)'
                            : isDark
                              ? '#1e293b'
                              : '#e2e8f0',
                          color: isActive ? '#ffffff' : isDark ? '#94a3b8' : '#475569'
                        }}
                      >
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Persistent Sidebar Widgets (Never Reset on Tab Switch!) */}
            {!sidebarCollapsed && (
              <div
                style={{
                  marginTop: '18px',
                  paddingTop: '14px',
                  borderTop: isDark ? '1px dashed #334155' : '1px dashed #cbd5e1',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '6px'
                    }}
                  >
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                      Persistent Desk Memo
                    </span>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        color: '#16a34a',
                        backgroundColor: isDark ? 'rgba(22, 163, 74, 0.15)' : '#dcfce7',
                        padding: '1px 6px',
                        borderRadius: '999px'
                      }}
                    >
                      Live
                    </span>
                  </div>
                  <textarea
                    value={deskMemo}
                    onChange={(e) => setDeskMemo(e.target.value)}
                    rows={2}
                    placeholder="Type a note and switch tabs..."
                    style={{
                      width: '100%',
                      resize: 'none',
                      borderRadius: '8px',
                      border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
                      backgroundColor: isDark ? '#0f172a' : '#ffffff',
                      color: isDark ? '#e2e8f0' : '#0f172a',
                      padding: '8px 9px',
                      fontSize: '11.5px',
                      lineHeight: 1.4,
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      color: '#64748b',
                      textTransform: 'uppercase',
                      marginBottom: '6px'
                    }}
                  >
                    Shift Checklist
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {shiftTasks.map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() =>
                          setShiftTasks((prev) =>
                            prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t))
                          )
                        }
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '7px',
                          textAlign: 'left',
                          padding: '6px 8px',
                          borderRadius: '8px',
                          border: isDark ? '1px solid #1e293b' : '1px solid #e2e8f0',
                          backgroundColor: isDark ? '#0f172a' : '#ffffff',
                          color: task.done ? '#64748b' : isDark ? '#e2e8f0' : '#334155',
                          fontSize: '11.5px',
                          fontWeight: 600,
                          textDecoration: task.done ? 'line-through' : 'none',
                          cursor: 'pointer'
                        }}
                      >
                        <span
                          style={{
                            width: '15px',
                            height: '15px',
                            borderRadius: '4px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: task.done ? '#22c55e' : 'transparent',
                            border: task.done ? '1px solid #22c55e' : '1px solid #94a3b8',
                            color: '#ffffff',
                            flexShrink: 0
                          }}
                        >
                          {task.done && <Icon name="check" size={10} />}
                        </span>
                        <span>{task.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Footer: Active Librarian Badge */}
          <div
            style={{
              padding: sidebarCollapsed ? '8px' : '10px',
              borderRadius: '10px',
              backgroundColor: isDark ? '#111827' : '#ffffff',
              border: isDark ? '1px solid #1e293b' : '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
              gap: '9px'
            }}
          >
            <div
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11.5px',
                fontWeight: 800,
                flexShrink: 0
              }}
            >
              CA
            </div>
            {!sidebarCollapsed && (
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: isDark ? '#f8fafc' : '#0f172a' }}>
                  Chief Librarian
                </div>
                <div style={{ fontSize: '10.5px', color: '#64748b' }}>Sidebar stays mounted</div>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT CONTENT BOX (<Outlet /> SLOT) */}
        <main
          style={{
            backgroundColor: isDark ? '#0f172a' : '#f1f5f9',
            padding: '18px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}
        >
          {/* Outlet Slot Indicator & Dynamic Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
              paddingBottom: '12px',
              borderBottom: isDark ? '1px solid #1e293b' : '1px solid #cbd5e1'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                <span
                  style={{
                    fontSize: '10.5px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: '#16a34a',
                    backgroundColor: isDark ? 'rgba(22, 163, 74, 0.16)' : '#dcfce7',
                    padding: '2px 8px',
                    borderRadius: '999px'
                  }}
                >
                  &lt;Outlet /&gt; Active
                </span>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', Consolas, monospace",
                    fontSize: '11.5px',
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}
                >
                  admin / {currentMeta.label.toLowerCase()}
                </span>
              </div>
              <h3
                style={{
                  margin: 0,
                  fontSize: '19px',
                  fontWeight: 800,
                  color: isDark ? '#f8fafc' : '#0f172a',
                  letterSpacing: '-0.015em'
                }}
              >
                {currentMeta.label}
              </h3>
              <p style={{ margin: '2px 0 0 0', fontSize: '12.5px', color: isDark ? '#94a3b8' : '#475569' }}>
                {currentMeta.subtitle}
              </p>
            </div>
          </div>

          {/* Swappable Child Route Content */}
          <div key={activeTab} className="mod03-outlet-enter">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

// ============================================================================
// REUSABLE MODAL COMPONENT FOR BOOKS & MEMBERS ACTIONS
// ============================================================================

const ModalDialog: React.FC<{
  open: boolean;
  title: string;
  onClose: () => void;
  isDark: boolean;
  children: React.ReactNode;
}> = ({ open, title, onClose, isDark, children }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(2, 6, 23, 0.68)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        zIndex: 1000
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '470px',
          backgroundColor: isDark ? '#1e293b' : '#ffffff',
          color: isDark ? '#f8fafc' : '#0f172a',
          border: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '14px',
            paddingBottom: '10px',
            borderBottom: isDark ? '1px solid #334155' : '1px solid #e2e8f0'
          }}
        >
          <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 800 }}>{title}</h4>
          <button
            type="button"
            onClick={onClose}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: isDark ? '#334155' : '#f1f5f9',
              color: isDark ? '#e2e8f0' : '#475569',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <Icon name="close" size={14} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

// ============================================================================
// STEP 3 & 4: MAIN WORKSPACE WRAPPING 3 INTERACTIVE CHILD SCREENS
// ============================================================================

export const Mod03_StudentWorkspace: React.FC = () => {
  // Step 3: Active tab state initialized to 'index'
  const [activeTab, setActiveTab] = useState<AdminTab>('index');
  const [themeMode, setThemeMode] = useState<'light' | 'slate'>('light');

  // Shared Library State across all 3 nested screens
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [loans, setLoans] = useState<LoanRecord[]>(INITIAL_LOANS);
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Overview screen state
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [quickMemberId, setQuickMemberId] = useState<string>('m1');
  const [quickBookId, setQuickBookId] = useState<string>('b1');

  // Books screen state
  const [bookSearch, setBookSearch] = useState('');
  const [bookCategory, setBookCategory] = useState<string>('All');
  const [bookAvailability, setBookAvailability] = useState<'all' | 'available' | 'out'>('all');
  const [bookSort, setBookSort] = useState<'title' | 'available' | 'rating'>('title');
  const [bookView, setBookView] = useState<'grid' | 'table'>('grid');
  const [showAddBookModal, setShowAddBookModal] = useState(false);
  const [inspectBookId, setInspectBookId] = useState<string | null>(null);
  const [issueTargetMemberId, setIssueTargetMemberId] = useState<string>('m1');

  // New Book form state
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newIsbn, setNewIsbn] = useState('');
  const [newCategory, setNewCategory] = useState<Book['category']>('Systems');
  const [newShelf, setNewShelf] = useState('SY-108');
  const [newCopies, setNewCopies] = useState(3);
  const [bookFormError, setBookFormError] = useState('');

  // Members screen state
  const [memberSearch, setMemberSearch] = useState('');
  const [memberFilter, setMemberFilter] = useState<'all' | 'active' | 'overdue' | 'suspended'>('all');
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>('m2');
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);

  // New Member form state
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberDept, setNewMemberDept] = useState('CSE');
  const [newMemberTier, setNewMemberTier] = useState<Member['tier']>('UG Scholar');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [memberFormError, setMemberFormError] = useState('');

  const isDark = themeMode === 'slate';

  // Helper: Show transient toast banner
  const pushToast = (text: string, tone: ToastState['tone'] = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3000);
  };

  // Helper: Append to live audit log
  const logActivity = (type: ActivityItem['type'], message: string, route: AdminTab) => {
    const now = new Date();
    const timestamp = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setActivities((prev) => [{ id: `a-${Date.now()}`, timestamp, type, message, route }, ...prev].slice(0, 8));
  };

  // Derived Telemetry Metrics
  const stats = useMemo(() => {
    const totalCopies = books.reduce((sum, b) => sum + b.totalCopies, 0);
    const availableCopies = books.reduce((sum, b) => sum + b.availableCopies, 0);
    const activeLoans = loans.filter((l) => !l.returned);
    const overdueLoans = activeLoans.filter((l) => l.overdue);
    const totalFines = members.reduce((sum, m) => sum + m.fineBalance, 0);
    const circulationPct = totalCopies > 0 ? Math.round(((totalCopies - availableCopies) / totalCopies) * 100) : 0;
    return { totalCopies, availableCopies, activeLoans, overdueLoans, totalFines, circulationPct };
  }, [books, loans, members]);

  // Helper: Count active loans per member
  const getMemberActiveLoans = (memberId: string) =>
    loans.filter((l) => l.memberId === memberId && !l.returned);

  // Core Action: Issue a book copy to a member
  const handleIssueBook = (bookId: string, memberId: string) => {
    const book = books.find((b) => b.id === bookId);
    const member = members.find((m) => m.id === memberId);
    if (!book || !member) return;

    if (member.status === 'suspended') {
      pushToast(`${member.name} is suspended — settle fines first.`, 'warning');
      return;
    }
    if (book.availableCopies <= 0) {
      pushToast(`No available copies of "${book.title}".`, 'warning');
      return;
    }
    const currentCount = getMemberActiveLoans(memberId).length;
    if (currentCount >= member.maxQuota) {
      pushToast(`${member.name} reached loan quota (${member.maxQuota}).`, 'warning');
      return;
    }

    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, availableCopies: b.availableCopies - 1 } : b))
    );
    setLoans((prev) => [
      {
        id: `l-${Date.now()}`,
        bookId,
        memberId,
        issuedAt: 'Today',
        dueDate: 'Dec 17',
        returned: false,
        overdue: false
      },
      ...prev
    ]);
    logActivity('issue', `Issued "${book.title}" to ${member.name}`, 'books');
    pushToast(`Issued "${book.title}" to ${member.name}`, 'success');
  };

  // Core Action: Return a loaned book
  const handleReturnLoan = (loanId: string) => {
    const loan = loans.find((l) => l.id === loanId);
    if (!loan || loan.returned) return;
    const book = books.find((b) => b.id === loan.bookId);
    const member = members.find((m) => m.id === loan.memberId);

    setLoans((prev) => prev.map((l) => (l.id === loanId ? { ...l, returned: true, overdue: false } : l)));
    setBooks((prev) =>
      prev.map((b) =>
        b.id === loan.bookId ? { ...b, availableCopies: Math.min(b.totalCopies, b.availableCopies + 1) } : b
      )
    );
    logActivity('return', `${member?.name ?? 'Member'} returned "${book?.title ?? 'Book'}"`, 'members');
    pushToast(`Returned "${book?.title ?? 'Book'}" to shelf ${book?.shelf ?? ''}`, 'info');
  };

  // Core Action: Restock copies
  const handleRestockBook = (bookId: string) => {
    const book = books.find((b) => b.id === bookId);
    if (!book) return;
    setBooks((prev) =>
      prev.map((b) =>
        b.id === bookId ? { ...b, totalCopies: b.totalCopies + 1, availableCopies: b.availableCopies + 1 } : b
      )
    );
    logActivity('catalog', `Added 1 copy of "${book.title}" (${book.shelf})`, 'books');
    pushToast(`Restocked "${book.title}" (+1 copy)`, 'success');
  };

  // Core Action: Settle member fine
  const handleSettleFine = (memberId: string) => {
    const member = members.find((m) => m.id === memberId);
    if (!member || member.fineBalance <= 0) return;
    const paid = member.fineBalance;
    const hasOverdueLoans = loans.some((l) => l.memberId === memberId && !l.returned && l.overdue);

    setMembers((prev) =>
      prev.map((m) =>
        m.id === memberId
          ? {
              ...m,
              fineBalance: 0,
              status: m.status === 'suspended' ? 'active' : hasOverdueLoans ? 'overdue' : 'active'
            }
          : m
      )
    );
    logActivity('fine', `Collected ₹${paid} fine from ${member.name}`, 'members');
    pushToast(`Settled ₹${paid} fine for ${member.name}`, 'success');
  };

  // Core Action: Toggle member suspension
  const handleToggleSuspend = (memberId: string) => {
    const member = members.find((m) => m.id === memberId);
    if (!member) return;
    const nextStatus: Member['status'] = member.status === 'suspended' ? 'active' : 'suspended';
    setMembers((prev) => prev.map((m) => (m.id === memberId ? { ...m, status: nextStatus } : m)));
    logActivity(
      'member',
      `${member.name} account ${nextStatus === 'suspended' ? 'suspended' : 'reactivated'}`,
      'members'
    );
    pushToast(`${member.name} is now ${nextStatus}`, nextStatus === 'suspended' ? 'warning' : 'success');
  };

  // Core Action: Create new book
  const handleCreateBook = () => {
    if (!newTitle.trim() || !newAuthor.trim() || !newShelf.trim()) {
      setBookFormError('Title, Author, and Shelf code are required.');
      return;
    }
    const accents: Record<Book['category'], string> = {
      Systems: '#7c3aed',
      Algorithms: '#059669',
      Architecture: '#2563eb',
      'AI & Data': '#db2777',
      Frontend: '#0284c7'
    };
    const created: Book = {
      id: `b-${Date.now()}`,
      isbn: newIsbn.trim() || `978-013${Math.floor(1000000 + Math.random() * 8999999)}`,
      title: newTitle.trim(),
      author: newAuthor.trim(),
      category: newCategory,
      shelf: newShelf.trim().toUpperCase(),
      totalCopies: Math.max(1, newCopies),
      availableCopies: Math.max(1, newCopies),
      rating: 4.8,
      accent: accents[newCategory],
      year: 2025
    };
    setBooks((prev) => [created, ...prev]);
    logActivity('catalog', `Cataloged "${created.title}" (${created.totalCopies} copies)`, 'books');
    pushToast(`Added "${created.title}" to catalog`, 'success');
    setNewTitle('');
    setNewAuthor('');
    setNewIsbn('');
    setNewCopies(3);
    setBookFormError('');
    setShowAddBookModal(false);
  };

  // Core Action: Register new member
  const handleCreateMember = () => {
    if (!newMemberName.trim() || !newMemberEmail.trim()) {
      setMemberFormError('Full name and email are required.');
      return;
    }
    const quotaByTier: Record<Member['tier'], number> = {
      'UG Scholar': 4,
      'PG Fellow': 6,
      Faculty: 10
    };
    const created: Member = {
      id: `m-${Date.now()}`,
      code: `LIB-${Math.floor(2500 + Math.random() * 499)}`,
      name: newMemberName.trim(),
      department: newMemberDept,
      tier: newMemberTier,
      email: newMemberEmail.trim(),
      fineBalance: 0,
      maxQuota: quotaByTier[newMemberTier],
      status: 'active',
      joined: 'Dec 2026'
    };
    setMembers((prev) => [created, ...prev]);
    logActivity('member', `Registered new ${created.tier}: ${created.name} (${created.code})`, 'members');
    pushToast(`Registered ${created.name} (${created.code})`, 'success');
    setNewMemberName('');
    setNewMemberEmail('');
    setMemberFormError('');
    setShowAddMemberModal(false);
  };

  // Filtered & Sorted Books
  const filteredBooks = useMemo(() => {
    const q = bookSearch.toLowerCase().trim();
    return books
      .filter((b) => {
        const matchesSearch =
          !q ||
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.isbn.toLowerCase().includes(q) ||
          b.shelf.toLowerCase().includes(q);
        const matchesCat = bookCategory === 'All' || b.category === bookCategory;
        const matchesAvail =
          bookAvailability === 'all' ||
          (bookAvailability === 'available' ? b.availableCopies > 0 : b.availableCopies === 0);
        return matchesSearch && matchesCat && matchesAvail;
      })
      .sort((a, b) => {
        if (bookSort === 'available') return b.availableCopies - a.availableCopies;
        if (bookSort === 'rating') return b.rating - a.rating;
        return a.title.localeCompare(b.title);
      });
  }, [books, bookSearch, bookCategory, bookAvailability, bookSort]);

  // Filtered Members
  const filteredMembers = useMemo(() => {
    const q = memberSearch.toLowerCase().trim();
    return members.filter((m) => {
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q);
      const matchesStatus = memberFilter === 'all' || m.status === memberFilter;
      return matchesSearch && matchesStatus;
    });
  }, [members, memberSearch, memberFilter]);

  const cardSurface: React.CSSProperties = {
    backgroundColor: isDark ? '#1e293b' : '#ffffff',
    border: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
    borderRadius: '14px',
    color: isDark ? '#f8fafc' : '#0f172a',
    boxShadow: isDark ? '0 8px 24px rgba(0,0,0,0.25)' : '0 2px 10px rgba(15, 23, 42, 0.04)'
  };

  const inputStyle: React.CSSProperties = {
    padding: '8px 12px',
    borderRadius: '9px',
    border: isDark ? '1px solid #475569' : '1px solid #cbd5e1',
    backgroundColor: isDark ? '#0f172a' : '#ffffff',
    color: isDark ? '#f8fafc' : '#0f172a',
    fontSize: '13px',
    outline: 'none'
  };

  const inspectedBook = books.find((b) => b.id === inspectBookId) || null;
  const inspectedBookLoans = loans.filter((l) => l.bookId === inspectBookId && !l.returned);

  return (
    <div style={{ position: 'relative' }}>
      {/* Live Toast Feedback */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: '22px',
            right: '22px',
            zIndex: 1100,
            backgroundColor:
              toast.tone === 'warning' ? '#92400e' : toast.tone === 'info' ? '#1e40af' : '#065f46',
            color: '#ffffff',
            padding: '10px 16px',
            borderRadius: '12px',
            fontSize: '13px',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 14px 30px rgba(15, 23, 42, 0.3)'
          }}
        >
          <Icon name={toast.tone === 'warning' ? 'alert' : 'check'} size={15} />
          <span>{toast.text}</span>
        </div>
      )}

      {/* ====================================================================
          STEP 3: WRAP THE 3 CHILD SCREENS INSIDE <AdminLayout>...</AdminLayout>
         ==================================================================== */}
      <AdminLayout
        activeTab={activeTab}
        onSelect={setActiveTab}
        badges={{
          books: books.length,
          members: members.length
        }}
        themeMode={themeMode}
        onToggleTheme={() => setThemeMode((t) => (t === 'light' ? 'slate' : 'light'))}
      >
        {/* ================================================================
            CHILD SCREEN 1: OVERVIEW (/admin)
           ================================================================ */}
        {activeTab === 'index' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* 4 KPI Telemetry Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
                gap: '12px'
              }}
            >
              <div className="mod03-hover-lift" style={{ ...cardSurface, padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                    Catalog Stock
                  </span>
                  <span style={{ color: '#2563eb', backgroundColor: isDark ? '#172554' : '#eff6ff', padding: '5px', borderRadius: '8px', display: 'inline-flex' }}>
                    <Icon name="books" size={14} />
                  </span>
                </div>
                <div style={{ fontSize: '24px', fontWeight: 800, lineHeight: 1.1 }}>
                  {stats.availableCopies}{' '}
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>/ {stats.totalCopies}</span>
                </div>
                <div style={{ marginTop: '8px', height: '5px', borderRadius: '999px', backgroundColor: isDark ? '#334155' : '#e2e8f0', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${Math.round((stats.availableCopies / Math.max(1, stats.totalCopies)) * 100)}%`,
                      height: '100%',
                      backgroundColor: '#2563eb',
                      borderRadius: '999px'
                    }}
                  />
                </div>
              </div>

              <div className="mod03-hover-lift" style={{ ...cardSurface, padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                    Active Loans
                  </span>
                  <span style={{ color: '#7c3aed', backgroundColor: isDark ? '#2e1065' : '#f5f3ff', padding: '5px', borderRadius: '8px', display: 'inline-flex' }}>
                    <Icon name="spark" size={14} />
                  </span>
                </div>
                <div style={{ fontSize: '24px', fontWeight: 800, lineHeight: 1.1 }}>
                  {stats.activeLoans.length}{' '}
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#7c3aed' }}>
                    ({stats.circulationPct}% out)
                  </span>
                </div>
                <div style={{ marginTop: '8px', fontSize: '11.5px', color: '#64748b' }}>
                  Across {members.filter((m) => m.status !== 'suspended').length} eligible patrons
                </div>
              </div>

              <div
                className="mod03-hover-lift"
                onClick={() => {
                  setMemberFilter('overdue');
                  setActiveTab('members');
                }}
                style={{ ...cardSurface, padding: '16px', cursor: 'pointer' }}
                title="Click to inspect overdue members"
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                    Overdue Alerts
                  </span>
                  <span style={{ color: '#dc2626', backgroundColor: isDark ? '#450a0a' : '#fef2f2', padding: '5px', borderRadius: '8px', display: 'inline-flex' }}>
                    <Icon name="alert" size={14} />
                  </span>
                </div>
                <div style={{ fontSize: '24px', fontWeight: 800, lineHeight: 1.1, color: stats.overdueLoans.length > 0 ? '#ef4444' : '#22c55e' }}>
                  {stats.overdueLoans.length}
                </div>
                <div style={{ marginTop: '8px', fontSize: '11.5px', fontWeight: 700, color: '#2563eb', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Jump to Overdue <Icon name="arrowRight" size={12} />
                </div>
              </div>

              <div className="mod03-hover-lift" style={{ ...cardSurface, padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                    Pending Fines
                  </span>
                  <span style={{ color: '#d97706', backgroundColor: isDark ? '#451a03' : '#fffbeb', padding: '5px', borderRadius: '8px', display: 'inline-flex' }}>
                    <Icon name="clock" size={14} />
                  </span>
                </div>
                <div style={{ fontSize: '24px', fontWeight: 800, lineHeight: 1.1 }}>₹{stats.totalFines}</div>
                <div style={{ marginTop: '8px', fontSize: '11.5px', color: '#64748b' }}>
                  {members.filter((m) => m.fineBalance > 0).length} accounts with balance
                </div>
              </div>
            </div>

            {/* Middle Row: 7-Day SVG Circulation Analytics + Quick Issue Desk */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '14px'
              }}
            >
              {/* Custom Interactive SVG Chart */}
              <div style={{ ...cardSurface, padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 800 }}>7-Day Circulation Velocity</div>
                    <div style={{ fontSize: '11.5px', color: '#64748b' }}>Hover bars to inspect daily issues vs returns</div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', fontSize: '11px', fontWeight: 700 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#3b82f6' }} />
                      Issued
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#10b981' }} />
                      Returned
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '8px', height: '145px', paddingTop: '14px' }}>
                  {WEEKLY_CIRCULATION.map((item, idx) => {
                    const maxVal = 26;
                    const issuedH = Math.round((item.issued / maxVal) * 105);
                    const returnedH = Math.round((item.returned / maxVal) * 105);
                    const isHover = hoveredDay === idx;

                    return (
                      <div
                        key={item.day}
                        onMouseEnter={() => setHoveredDay(idx)}
                        onMouseLeave={() => setHoveredDay(null)}
                        style={{
                          flex: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '6px',
                          position: 'relative',
                          cursor: 'pointer'
                        }}
                      >
                        {isHover && (
                          <div
                            style={{
                              position: 'absolute',
                              top: '-24px',
                              backgroundColor: '#0f172a',
                              color: '#ffffff',
                              fontSize: '10.5px',
                              fontWeight: 700,
                              padding: '3px 7px',
                              borderRadius: '6px',
                              whiteSpace: 'nowrap',
                              zIndex: 5
                            }}
                          >
                            {item.issued} out / {item.returned} in
                          </div>
                        )}
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '110px' }}>
                          <div
                            style={{
                              width: '12px',
                              height: `${issuedH}px`,
                              borderRadius: '4px 4px 2px 2px',
                              background: isHover ? '#2563eb' : 'linear-gradient(180deg, #60a5fa 0%, #2563eb 100%)',
                              transition: 'height 0.2s ease'
                            }}
                          />
                          <div
                            style={{
                              width: '12px',
                              height: `${returnedH}px`,
                              borderRadius: '4px 4px 2px 2px',
                              background: isHover ? '#059669' : 'linear-gradient(180deg, #34d399 0%, #059669 100%)',
                              transition: 'height 0.2s ease'
                            }}
                          />
                        </div>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: isHover ? '#3b82f6' : '#64748b' }}>
                          {item.day}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Circulation Desk */}
              <div style={{ ...cardSurface, padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 800 }}>Quick Circulation Desk</div>
                  <div style={{ fontSize: '11.5px', color: '#64748b', marginBottom: '12px' }}>
                    Issue a book directly — updates Catalog &amp; Member routes live
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', marginBottom: '4px' }}>
                        SELECT PATRON
                      </label>
                      <select
                        value={quickMemberId}
                        onChange={(e) => setQuickMemberId(e.target.value)}
                        style={{ ...inputStyle, width: '100%' }}
                      >
                        {members.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name} ({m.code}) — {getMemberActiveLoans(m.id).length}/{m.maxQuota} loans
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', marginBottom: '4px' }}>
                        SELECT BOOK
                      </label>
                      <select
                        value={quickBookId}
                        onChange={(e) => setQuickBookId(e.target.value)}
                        style={{ ...inputStyle, width: '100%' }}
                      >
                        {books.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.title} ({b.availableCopies} avail • {b.shelf})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => handleIssueBook(quickBookId, quickMemberId)}
                    style={{
                      flex: 1,
                      padding: '9px 14px',
                      borderRadius: '9px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
                      color: '#ffffff',
                      fontSize: '13px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Issue Book Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('books')}
                    style={{
                      padding: '9px 12px',
                      borderRadius: '9px',
                      border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
                      backgroundColor: isDark ? '#0f172a' : '#f8fafc',
                      color: isDark ? '#e2e8f0' : '#334155',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Browse Catalog →
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Row: Live Audit Stream */}
            <div style={{ ...cardSurface, padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{ fontSize: '14px', fontWeight: 800 }}>Real-Time Audit Stream</div>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>
                  Synced across all &lt;Outlet /&gt; views
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {activities.slice(0, 5).map((act) => {
                  const pillColors: Record<ActivityItem['type'], { bg: string; fg: string; label: string }> = {
                    issue: { bg: '#dbeafe', fg: '#1d4ed8', label: 'ISSUE' },
                    return: { bg: '#dcfce7', fg: '#15803d', label: 'RETURN' },
                    catalog: { bg: '#f3e8ff', fg: '#7e22ce', label: 'CATALOG' },
                    member: { bg: '#e0f2fe', fg: '#0369a1', label: 'MEMBER' },
                    fine: { bg: '#fef3c7', fg: '#b45309', label: 'FINE' }
                  };
                  const tone = pillColors[act.type];
                  return (
                    <div
                      key={act.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        padding: '8px 10px',
                        borderRadius: '10px',
                        backgroundColor: isDark ? '#0f172a' : '#f8fafc',
                        border: isDark ? '1px solid #1e293b' : '1px solid #e2e8f0'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 800,
                            padding: '2px 7px',
                            borderRadius: '6px',
                            backgroundColor: tone.bg,
                            color: tone.fg,
                            flexShrink: 0
                          }}
                        >
                          {tone.label}
                        </span>
                        <span style={{ fontSize: '12.5px', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {act.message}
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                        <span style={{ fontSize: '11px', color: '#64748b' }}>{act.timestamp}</span>
                        <button
                          type="button"
                          onClick={() => setActiveTab(act.route)}
                          style={{
                            border: 'none',
                            backgroundColor: 'transparent',
                            color: '#3b82f6',
                            fontSize: '11.5px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          Open →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            CHILD SCREEN 2: BOOKS CATALOG (/admin/books)
           ================================================================ */}
        {activeTab === 'books' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Filter & Action Toolbar */}
            <div style={{ ...cardSurface, padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: '1 1 240px' }}>
                  <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', display: 'inline-flex' }}>
                    <Icon name="search" size={14} />
                  </span>
                  <input
                    type="text"
                    value={bookSearch}
                    onChange={(e) => setBookSearch(e.target.value)}
                    placeholder="Search title, author, ISBN, or shelf..."
                    style={{ ...inputStyle, width: '100%', paddingLeft: '32px' }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <select
                    value={bookAvailability}
                    onChange={(e) => setBookAvailability(e.target.value as 'all' | 'available' | 'out')}
                    style={inputStyle}
                  >
                    <option value="all">All Stock</option>
                    <option value="available">Available Only</option>
                    <option value="out">Checked Out (0)</option>
                  </select>

                  <select
                    value={bookSort}
                    onChange={(e) => setBookSort(e.target.value as 'title' | 'available' | 'rating')}
                    style={inputStyle}
                  >
                    <option value="title">Sort: Title A–Z</option>
                    <option value="available">Sort: Most Available</option>
                    <option value="rating">Sort: Highest Rated</option>
                  </select>

                  <div
                    style={{
                      display: 'inline-flex',
                      borderRadius: '9px',
                      border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
                      overflow: 'hidden'
                    }}
                  >
                    {(['grid', 'table'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setBookView(mode)}
                        style={{
                          padding: '7px 11px',
                          border: 'none',
                          backgroundColor:
                            bookView === mode ? '#2563eb' : isDark ? '#0f172a' : '#f8fafc',
                          color: bookView === mode ? '#ffffff' : isDark ? '#cbd5e1' : '#475569',
                          fontSize: '12px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textTransform: 'capitalize'
                        }}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddBookModal(true)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 14px',
                      borderRadius: '9px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
                      color: '#ffffff',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    <Icon name="plus" size={14} /> Add Book
                  </button>
                </div>
              </div>

              {/* Category Pills */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {['All', 'Architecture', 'Systems', 'Algorithms', 'Frontend', 'AI & Data'].map((cat) => {
                  const active = bookCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setBookCategory(cat)}
                      style={{
                        padding: '5px 11px',
                        borderRadius: '999px',
                        border: active ? '1px solid #2563eb' : isDark ? '1px solid #334155' : '1px solid #e2e8f0',
                        backgroundColor: active ? '#2563eb' : isDark ? '#0f172a' : '#f8fafc',
                        color: active ? '#ffffff' : isDark ? '#cbd5e1' : '#475569',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Empty Search Guard */}
            {filteredBooks.length === 0 ? (
              <div style={{ ...cardSurface, padding: '32px', textAlign: 'center' }}>
                <div style={{ fontSize: '15px', fontWeight: 800, marginBottom: '4px' }}>No matching books found</div>
                <div style={{ fontSize: '12.5px', color: '#64748b', marginBottom: '12px' }}>
                  Try clearing your search query or switching category filters.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setBookSearch('');
                    setBookCategory('All');
                    setBookAvailability('all');
                  }}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: '#2563eb',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : bookView === 'grid' ? (
              /* GRID VIEW */
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '12px'
                }}
              >
                {filteredBooks.map((book) => {
                  const stockPct = Math.round((book.availableCopies / Math.max(1, book.totalCopies)) * 100);
                  const out = book.availableCopies === 0;
                  return (
                    <div
                      key={book.id}
                      className="mod03-hover-lift"
                      style={{
                        ...cardSurface,
                        padding: '15px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '12px',
                        borderTop: `4px solid ${book.accent}`
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span
                            style={{
                              fontSize: '10.5px',
                              fontWeight: 800,
                              padding: '2px 8px',
                              borderRadius: '999px',
                              backgroundColor: `${book.accent}1a`,
                              color: book.accent
                            }}
                          >
                            {book.category}
                          </span>
                          <span
                            style={{
                              fontFamily: "'JetBrains Mono', Consolas, monospace",
                              fontSize: '11px',
                              fontWeight: 700,
                              color: '#64748b'
                            }}
                          >
                            {book.shelf}
                          </span>
                        </div>

                        <h4 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: 800, lineHeight: 1.25 }}>
                          {book.title}
                        </h4>
                        <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>
                          {book.author} • {book.year}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', fontWeight: 700, marginBottom: '4px' }}>
                          <span style={{ color: out ? '#ef4444' : '#16a34a' }}>
                            {out ? 'All Copies Loaned' : `${book.availableCopies} of ${book.totalCopies} Available`}
                          </span>
                          <span style={{ color: '#f59e0b' }}>★ {book.rating.toFixed(1)}</span>
                        </div>

                        <div style={{ height: '6px', borderRadius: '999px', backgroundColor: isDark ? '#334155' : '#e2e8f0', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${stockPct}%`,
                              height: '100%',
                              backgroundColor: out ? '#ef4444' : book.accent,
                              borderRadius: '999px',
                              transition: 'width 0.25s ease'
                            }}
                          />
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setInspectBookId(book.id)}
                          style={{
                            flex: 1,
                            padding: '7px 10px',
                            borderRadius: '8px',
                            border: 'none',
                            backgroundColor: out ? (isDark ? '#334155' : '#e2e8f0') : '#2563eb',
                            color: out ? (isDark ? '#e2e8f0' : '#334155') : '#ffffff',
                            fontSize: '12px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          {out ? 'Inspect Loans' : 'Issue / Inspect'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRestockBook(book.id)}
                          title="Add 1 copy to shelf"
                          style={{
                            padding: '7px 10px',
                            borderRadius: '8px',
                            border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
                            backgroundColor: isDark ? '#0f172a' : '#f8fafc',
                            color: isDark ? '#e2e8f0' : '#334155',
                            fontSize: '12px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          +1 Copy
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* TABLE VIEW */
              <div style={{ ...cardSurface, overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px' }}>
                  <thead>
                    <tr
                      style={{
                        backgroundColor: isDark ? '#0f172a' : '#f8fafc',
                        borderBottom: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
                        textAlign: 'left'
                      }}
                    >
                      <th style={{ padding: '11px 14px', fontWeight: 800 }}>Title &amp; Author</th>
                      <th style={{ padding: '11px 12px', fontWeight: 800 }}>Category</th>
                      <th style={{ padding: '11px 12px', fontWeight: 800 }}>Shelf</th>
                      <th style={{ padding: '11px 12px', fontWeight: 800 }}>Stock</th>
                      <th style={{ padding: '11px 14px', fontWeight: 800, textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBooks.map((book) => (
                      <tr key={book.id} style={{ borderBottom: isDark ? '1px solid #1e293b' : '1px solid #f1f5f9' }}>
                        <td style={{ padding: '10px 14px' }}>
                          <div style={{ fontWeight: 700 }}>{book.title}</div>
                          <div style={{ fontSize: '11px', color: '#64748b' }}>
                            {book.author} • {book.isbn}
                          </div>
                        </td>
                        <td style={{ padding: '10px 12px' }}>{book.category}</td>
                        <td style={{ padding: '10px 12px', fontFamily: "'JetBrains Mono', Consolas, monospace" }}>{book.shelf}</td>
                        <td style={{ padding: '10px 12px', fontWeight: 700, color: book.availableCopies === 0 ? '#ef4444' : '#16a34a' }}>
                          {book.availableCopies} / {book.totalCopies}
                        </td>
                        <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                          <button
                            type="button"
                            onClick={() => setInspectBookId(book.id)}
                            style={{
                              padding: '5px 10px',
                              borderRadius: '7px',
                              border: 'none',
                              backgroundColor: '#2563eb',
                              color: '#ffffff',
                              fontSize: '11.5px',
                              fontWeight: 700,
                              cursor: 'pointer',
                              marginRight: '6px'
                            }}
                          >
                            Manage
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRestockBook(book.id)}
                            style={{
                              padding: '5px 9px',
                              borderRadius: '7px',
                              border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
                              backgroundColor: 'transparent',
                              color: isDark ? '#e2e8f0' : '#334155',
                              fontSize: '11.5px',
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            +1
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ================================================================
            CHILD SCREEN 3: MEMBERS DIRECTORY & LOANS (/admin/members)
           ================================================================ */}
        {activeTab === 'members' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Search & Status Filter Toolbar */}
            <div style={{ ...cardSurface, padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ position: 'relative', flex: '1 1 220px' }}>
                <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', display: 'inline-flex' }}>
                  <Icon name="search" size={14} />
                </span>
                <input
                  type="text"
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  placeholder="Search member name, code, or department..."
                  style={{ ...inputStyle, width: '100%', paddingLeft: '32px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                {(['all', 'active', 'overdue', 'suspended'] as const).map((status) => {
                  const active = memberFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setMemberFilter(status)}
                      style={{
                        padding: '6px 11px',
                        borderRadius: '999px',
                        border: active ? '1px solid #2563eb' : isDark ? '1px solid #334155' : '1px solid #e2e8f0',
                        backgroundColor: active ? '#2563eb' : isDark ? '#0f172a' : '#f8fafc',
                        color: active ? '#ffffff' : isDark ? '#cbd5e1' : '#475569',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        textTransform: 'capitalize'
                      }}
                    >
                      {status}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setShowAddMemberModal(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 13px',
                    borderRadius: '9px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
                    color: '#ffffff',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  <Icon name="plus" size={14} /> Register Member
                </button>
              </div>
            </div>

            {/* Member Cards List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {filteredMembers.map((member) => {
                const memberLoans = getMemberActiveLoans(member.id);
                const isExpanded = expandedMemberId === member.id;
                const statusBadge =
                  member.status === 'active'
                    ? { bg: '#dcfce7', fg: '#15803d', label: 'ACTIVE' }
                    : member.status === 'overdue'
                      ? { bg: '#fef3c7', fg: '#b45309', label: 'OVERDUE' }
                      : { bg: '#fee2e2', fg: '#b91c1c', label: 'SUSPENDED' };

                const initials = member.name
                  .split(' ')
                  .slice(0, 2)
                  .map((p) => p[0])
                  .join('')
                  .toUpperCase();

                return (
                  <div key={member.id} style={{ ...cardSurface, padding: '14px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '12px'
                      }}
                    >
                      {/* Identity */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div
                          style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 800,
                            fontSize: '14px',
                            flexShrink: 0
                          }}
                        >
                          {initials}
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '14.5px', fontWeight: 800 }}>{member.name}</span>
                            <span
                              style={{
                                fontFamily: "'JetBrains Mono', Consolas, monospace",
                                fontSize: '11px',
                                color: '#64748b'
                              }}
                            >
                              {member.code}
                            </span>
                            <span
                              style={{
                                fontSize: '10px',
                                fontWeight: 800,
                                padding: '2px 8px',
                                borderRadius: '999px',
                                backgroundColor: statusBadge.bg,
                                color: statusBadge.fg
                              }}
                            >
                              {statusBadge.label}
                            </span>
                          </div>
                          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
                            {member.department} • {member.tier} • {member.email}
                          </div>
                        </div>
                      </div>

                      {/* Quota, Fines & Controls */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <div style={{ textAlign: 'right', marginRight: '4px' }}>
                          <div style={{ fontSize: '12px', fontWeight: 700 }}>
                            Loans: {memberLoans.length} / {member.maxQuota}
                          </div>
                          <div style={{ fontSize: '11.5px', fontWeight: 700, color: member.fineBalance > 0 ? '#ef4444' : '#16a34a' }}>
                            {member.fineBalance > 0 ? `Fine: ₹${member.fineBalance}` : 'No Fines'}
                          </div>
                        </div>

                        {member.fineBalance > 0 && (
                          <button
                            type="button"
                            onClick={() => handleSettleFine(member.id)}
                            style={{
                              padding: '7px 11px',
                              borderRadius: '8px',
                              border: 'none',
                              backgroundColor: '#059669',
                              color: '#ffffff',
                              fontSize: '11.5px',
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            Settle ₹{member.fineBalance}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleToggleSuspend(member.id)}
                          style={{
                            padding: '7px 10px',
                            borderRadius: '8px',
                            border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
                            backgroundColor: 'transparent',
                            color: member.status === 'suspended' ? '#22c55e' : '#ef4444',
                            fontSize: '11.5px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          {member.status === 'suspended' ? 'Reactivate' : 'Suspend'}
                        </button>

                        <button
                          type="button"
                          onClick={() => setExpandedMemberId(isExpanded ? null : member.id)}
                          style={{
                            padding: '7px 11px',
                            borderRadius: '8px',
                            border: 'none',
                            backgroundColor: isDark ? '#334155' : '#e2e8f0',
                            color: isDark ? '#f8fafc' : '#0f172a',
                            fontSize: '11.5px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          {isExpanded ? 'Hide Loans' : `Loans (${memberLoans.length})`}
                        </button>
                      </div>
                    </div>

                    {/* Expandable Active Loans Drawer */}
                    {isExpanded && (
                      <div
                        style={{
                          marginTop: '12px',
                          paddingTop: '12px',
                          borderTop: isDark ? '1px dashed #334155' : '1px dashed #cbd5e1',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '7px'
                        }}
                      >
                        {memberLoans.length === 0 ? (
                          <div style={{ fontSize: '12px', color: '#64748b' }}>
                            No active borrowed books for {member.name}.
                          </div>
                        ) : (
                          memberLoans.map((loan) => {
                            const book = books.find((b) => b.id === loan.bookId);
                            return (
                              <div
                                key={loan.id}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: '10px',
                                  padding: '8px 10px',
                                  borderRadius: '9px',
                                  backgroundColor: isDark ? '#0f172a' : '#f8fafc',
                                  border: loan.overdue
                                    ? '1px solid #f59e0b'
                                    : isDark
                                      ? '1px solid #1e293b'
                                      : '1px solid #e2e8f0'
                                }}
                              >
                                <div>
                                  <div style={{ fontSize: '12.5px', fontWeight: 700 }}>
                                    {book?.title ?? 'Unknown Book'}{' '}
                                    {loan.overdue && (
                                      <span style={{ color: '#d97706', fontSize: '11px', fontWeight: 800 }}>
                                        • OVERDUE
                                      </span>
                                    )}
                                  </div>
                                  <div style={{ fontSize: '11px', color: '#64748b' }}>
                                    Issued {loan.issuedAt} • Due {loan.dueDate} • Shelf {book?.shelf ?? '—'}
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleReturnLoan(loan.id)}
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '5px',
                                    padding: '6px 11px',
                                    borderRadius: '8px',
                                    border: 'none',
                                    backgroundColor: '#2563eb',
                                    color: '#ffffff',
                                    fontSize: '11.5px',
                                    fontWeight: 700,
                                    cursor: 'pointer'
                                  }}
                                >
                                  <Icon name="return" size={12} /> Return Copy
                                </button>
                              </div>
                            );
                          })
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </AdminLayout>

      {/* ====================================================================
          MODALS (BOOK INSPECTOR, ADD BOOK, REGISTER MEMBER)
         ==================================================================== */}
      <ModalDialog
        open={Boolean(inspectedBook)}
        title={inspectedBook ? `Manage: ${inspectedBook.title}` : ''}
        onClose={() => setInspectBookId(null)}
        isDark={isDark}
      >
        {inspectedBook && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                padding: '12px',
                borderRadius: '10px',
                backgroundColor: isDark ? '#0f172a' : '#f8fafc',
                border: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
                fontSize: '12.5px'
              }}
            >
              <div>
                <strong>Author:</strong> {inspectedBook.author}
              </div>
              <div>
                <strong>ISBN:</strong> {inspectedBook.isbn} • <strong>Shelf:</strong> {inspectedBook.shelf}
              </div>
              <div>
                <strong>Availability:</strong> {inspectedBook.availableCopies} / {inspectedBook.totalCopies} copies
              </div>
            </div>

            {inspectedBook.availableCopies > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b' }}>
                  ISSUE COPY TO PATRON
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <select
                    value={issueTargetMemberId}
                    onChange={(e) => setIssueTargetMemberId(e.target.value)}
                    style={{ ...inputStyle, flex: 1 }}
                  >
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.status})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleIssueBook(inspectedBook.id, issueTargetMemberId)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '8px',
                      border: 'none',
                      backgroundColor: '#2563eb',
                      color: '#ffffff',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Issue
                  </button>
                </div>
              </div>
            )}

            <div>
              <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b', marginBottom: '6px' }}>
                CURRENT BORROWERS ({inspectedBookLoans.length})
              </div>
              {inspectedBookLoans.length === 0 ? (
                <div style={{ fontSize: '12px', color: '#64748b' }}>All copies are currently on shelf.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {inspectedBookLoans.map((loan) => {
                    const borrower = members.find((m) => m.id === loan.memberId);
                    return (
                      <div
                        key={loan.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          backgroundColor: isDark ? '#0f172a' : '#f8fafc',
                          border: isDark ? '1px solid #334155' : '1px solid #e2e8f0',
                          fontSize: '12px'
                        }}
                      >
                        <div>
                          <strong>{borrower?.name ?? 'Unknown'}</strong> • Due {loan.dueDate}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleReturnLoan(loan.id)}
                          style={{
                            padding: '5px 10px',
                            borderRadius: '6px',
                            border: 'none',
                            backgroundColor: '#059669',
                            color: '#ffffff',
                            fontSize: '11.5px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          Mark Returned
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </ModalDialog>

      <ModalDialog
        open={showAddBookModal}
        title="Add New Book to Catalog"
        onClose={() => setShowAddBookModal(false)}
        isDark={isDark}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            placeholder="Book Title (e.g., Operating Systems)"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Author Name"
            value={newAuthor}
            onChange={(e) => setNewAuthor(e.target.value)}
            style={inputStyle}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <input
              type="text"
              placeholder="ISBN (optional)"
              value={newIsbn}
              onChange={(e) => setNewIsbn(e.target.value)}
              style={inputStyle}
            />
            <input
              type="text"
              placeholder="Shelf Code (e.g., CS-204)"
              value={newShelf}
              onChange={(e) => setNewShelf(e.target.value)}
              style={inputStyle}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as Book['category'])}
              style={inputStyle}
            >
              <option value="Systems">Systems</option>
              <option value="Algorithms">Algorithms</option>
              <option value="Architecture">Architecture</option>
              <option value="Frontend">Frontend</option>
              <option value="AI & Data">AI &amp; Data</option>
            </select>
            <input
              type="number"
              min={1}
              max={50}
              value={newCopies}
              onChange={(e) => setNewCopies(Number(e.target.value) || 1)}
              style={inputStyle}
            />
          </div>
          {bookFormError && <div style={{ color: '#ef4444', fontSize: '12px', fontWeight: 700 }}>{bookFormError}</div>}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
            <button
              type="button"
              onClick={() => setShowAddBookModal(false)}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
                backgroundColor: 'transparent',
                color: isDark ? '#e2e8f0' : '#334155',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreateBook}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Save Book
            </button>
          </div>
        </div>
      </ModalDialog>

      <ModalDialog
        open={showAddMemberModal}
        title="Register Library Member"
        onClose={() => setShowAddMemberModal(false)}
        isDark={isDark}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            placeholder="Full Name"
            value={newMemberName}
            onChange={(e) => setNewMemberName(e.target.value)}
            style={inputStyle}
          />
          <input
            type="email"
            placeholder="Institutional Email (e.g., name@sjbit.edu)"
            value={newMemberEmail}
            onChange={(e) => setNewMemberEmail(e.target.value)}
            style={inputStyle}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <select value={newMemberDept} onChange={(e) => setNewMemberDept(e.target.value)} style={inputStyle}>
              <option value="CSE">CSE</option>
              <option value="ISE">ISE</option>
              <option value="AI & ML">AI &amp; ML</option>
              <option value="ECE">ECE</option>
            </select>
            <select
              value={newMemberTier}
              onChange={(e) => setNewMemberTier(e.target.value as Member['tier'])}
              style={inputStyle}
            >
              <option value="UG Scholar">UG Scholar (4 max)</option>
              <option value="PG Fellow">PG Fellow (6 max)</option>
              <option value="Faculty">Faculty (10 max)</option>
            </select>
          </div>
          {memberFormError && (
            <div style={{ color: '#ef4444', fontSize: '12px', fontWeight: 700 }}>{memberFormError}</div>
          )}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
            <button
              type="button"
              onClick={() => setShowAddMemberModal(false)}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                border: isDark ? '1px solid #334155' : '1px solid #cbd5e1',
                backgroundColor: 'transparent',
                color: isDark ? '#e2e8f0' : '#334155',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreateMember}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Create Member
            </button>
          </div>
        </div>
      </ModalDialog>
    </div>
  );
};
