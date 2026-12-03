import React, { useMemo, useState } from 'react';

export type DeviceViewport = 'phone' | 'tablet' | 'laptop';
export type CourseTrack = 'All' | 'Frontend' | 'Systems' | 'AI & Data';
export type SortMode = 'featured' | 'duration-asc' | 'rating-desc';

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  instructor: string;
  track: Exclude<CourseTrack, 'All'>;
  durationWeeks: number;
  hoursPerWeek: number;
  rating: number;
  enrolledCount: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  accentGradient: string;
  badgeBg: string;
  summary: string;
  desktopHighlights: string[];
  syllabusModules: string[];
  tags: string[];
}

export interface DevicePresetConfig {
  id: DeviceViewport;
  label: string;
  shortLabel: string;
  maxWidth: string;
  gridColumns: number;
  viewportHint: string;
  frameWidthLabel: string;
  columnClass: string;
}

const DEVICE_CONFIGS: Record<DeviceViewport, DevicePresetConfig> = {
  phone: {
    id: 'phone',
    label: 'Phone',
    shortLabel: 'Mobile',
    maxWidth: '340px',
    gridColumns: 1,
    viewportHint: 'Compact single-column mobile layout (340px max frame)',
    frameWidthLabel: '340px',
    columnClass: 'grid-cols-1',
  },
  tablet: {
    id: 'tablet',
    label: 'Tablet',
    shortLabel: 'Tablet',
    maxWidth: '620px',
    gridColumns: 2,
    viewportHint: 'Balanced two-column tablet layout (620px max frame)',
    frameWidthLabel: '620px',
    columnClass: 'grid-cols-2',
  },
  laptop: {
    id: 'laptop',
    label: 'Laptop',
    shortLabel: 'Desktop',
    maxWidth: '100%',
    gridColumns: 3,
    viewportHint: 'Wide three-column laptop grid (100% full frame)',
    frameWidthLabel: '100%',
    columnClass: 'grid-cols-3',
  },
};

const DEVICE_ORDER: DeviceViewport[] = ['phone', 'tablet', 'laptop'];

const COURSE_ITEMS: CourseItem[] = [
  {
    id: 'crs-01',
    code: 'UI-204',
    title: 'Responsive Design & Grid Systems',
    instructor: 'Prof. Kavita Rao',
    track: 'Frontend',
    durationWeeks: 6,
    hoursPerWeek: 5,
    rating: 4.9,
    enrolledCount: 412,
    level: 'Intermediate',
    accentGradient: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)',
    badgeBg: '#eff6ff',
    summary:
      'Master CSS Grid tracks, fluid container sizing, adaptive cards, and viewport breakpoints without layout shifts.',
    desktopHighlights: [
      'Multi-breakpoint grid inspection tools',
      'Subgrid & auto-fit card alignment patterns',
      'Live accessibility contrast & focus audit',
    ],
    syllabusModules: [
      'Fluid Typography & Clamp Scales',
      'CSS Grid Column Tracks & Gaps',
      'Responsive Media & Aspect Ratios',
      'Keyboard & Screen-Reader Polish',
    ],
    tags: ['CSS Grid', 'Responsive', 'UI Polish'],
  },
  {
    id: 'crs-02',
    code: 'RT-301',
    title: 'React & TypeScript Architecture',
    instructor: 'Prof. Arjun Nair',
    track: 'Frontend',
    durationWeeks: 8,
    hoursPerWeek: 6,
    rating: 4.8,
    enrolledCount: 538,
    level: 'Intermediate',
    accentGradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    badgeBg: '#eef2ff',
    summary:
      'Structure scalable component trees, custom hooks, strict union states, and predictable UI transitions.',
    desktopHighlights: [
      'Strict TypeScript discriminated unions',
      'Custom hook lifecycle & cleanup labs',
      'State machine & async fetch patterns',
    ],
    syllabusModules: [
      'Typed Props & Discriminated Unions',
      'Effect Lifecycles & Race Prevention',
      'Reusable Hooks & Composition',
      'Error Boundaries & Recovery UIs',
    ],
    tags: ['React 19', 'TypeScript', 'Hooks'],
  },
  {
    id: 'crs-03',
    code: 'SY-315',
    title: 'Distributed & Edge Mesh Foundations',
    instructor: 'Dr. Siddharth Kulkarni',
    track: 'Systems',
    durationWeeks: 7,
    hoursPerWeek: 7,
    rating: 4.7,
    enrolledCount: 289,
    level: 'Advanced',
    accentGradient: 'linear-gradient(135deg, #0f766e 0%, #059669 100%)',
    badgeBg: '#f0fdfa',
    summary:
      'Explore resilient node synchronization, offline-first queues, retry backoff, and telemetry observability.',
    desktopHighlights: [
      'Packet & sync state timeline inspector',
      'Fault injection & backoff simulator',
      'Low-power field node diagnostics',
    ],
    syllabusModules: [
      'Idempotency & Retry Backoff',
      'Offline Queues & Conflict Resolution',
      'Health Checks & Telemetry Logs',
      'Throughput & Latency Profiling',
    ],
    tags: ['Systems', 'Resilience', 'Telemetry'],
  },
  {
    id: 'crs-04',
    code: 'AI-280',
    title: 'Applied Vision & Edge Inference',
    instructor: 'Dr. Ananya Deshmukh',
    track: 'AI & Data',
    durationWeeks: 6,
    hoursPerWeek: 6,
    rating: 4.9,
    enrolledCount: 476,
    level: 'Intermediate',
    accentGradient: 'linear-gradient(135deg, #b45309 0%, #dc2626 100%)',
    badgeBg: '#fffbeb',
    summary:
      'Prepare structured visual datasets, evaluate model confidence thresholds, and ship fast inference workflows.',
    desktopHighlights: [
      'Confidence score & threshold matrix',
      'Dataset class balance breakdown',
      'Quantized runtime latency benchmarks',
    ],
    syllabusModules: [
      'Image Labeling & Augmentation',
      'Precision, Recall & Threshold Tuning',
      'Model Compression & Quantization',
      'Deploying Lightweight Inference',
    ],
    tags: ['Vision', 'Evaluation', 'Edge AI'],
  },
];

const TRACK_FILTERS: CourseTrack[] = ['All', 'Frontend', 'Systems', 'AI & Data'];

function getLevelPillColors(level: CourseItem['level']): {
  bg: string;
  text: string;
  border: string;
} {
  if (level === 'Beginner') {
    return { bg: '#dcfce7', text: '#166534', border: '#86efac' };
  }
  if (level === 'Advanced') {
    return { bg: '#fee2e2', text: '#991b1b', border: '#fca5a5' };
  }
  return { bg: '#dbeafe', text: '#1e40af', border: '#93c5fd' };
}

function formatCompactStudents(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k students`;
  }
  return `${count} students`;
}

export const Mod08_StudentWorkspace: React.FC = () => {
  // Step 1: Required device state ('phone' | 'tablet' | 'laptop')
  const [device, setDevice] = useState<DeviceViewport>('phone');

  // Interactive gallery & course explorer state
  const [selectedTrack, setSelectedTrack] = useState<CourseTrack>('All');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [savedCourseIds, setSavedCourseIds] = useState<string[]>(['crs-01', 'crs-02']);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(['crs-01']);
  const [activeCourseId, setActiveCourseId] = useState<string>('crs-01');
  const [showRulerGuides, setShowRulerGuides] = useState<boolean>(true);
  const [compactCards, setCompactCards] = useState<boolean>(false);

  const activeDeviceConfig = DEVICE_CONFIGS[device];

  const toggleSavedCourse = (courseId: string) => {
    setSavedCourseIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const toggleEnrollCourse = (courseId: string) => {
    setEnrolledCourseIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const visibleCourses = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filtered = COURSE_ITEMS.filter((course) => {
      const trackOk = selectedTrack === 'All' || course.track === selectedTrack;
      const searchOk =
        normalizedSearch.length === 0 ||
        course.title.toLowerCase().includes(normalizedSearch) ||
        course.code.toLowerCase().includes(normalizedSearch) ||
        course.instructor.toLowerCase().includes(normalizedSearch) ||
        course.tags.some((tag) => tag.toLowerCase().includes(normalizedSearch));
      return trackOk && searchOk;
    });

    if (sortMode === 'duration-asc') {
      return [...filtered].sort((a, b) => a.durationWeeks - b.durationWeeks);
    }
    if (sortMode === 'rating-desc') {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }
    return filtered;
  }, [selectedTrack, searchTerm, sortMode]);

  const inspectedCourse = useMemo(() => {
    const found = COURSE_ITEMS.find((c) => c.id === activeCourseId);
    return found ?? visibleCourses[0] ?? COURSE_ITEMS[0];
  }, [activeCourseId, visibleCourses]);

  const totalWeeklyHours = useMemo(() => {
    return COURSE_ITEMS.filter((c) => enrolledCourseIds.includes(c.id)).reduce(
      (sum, item) => sum + item.hoursPerWeek,
      0
    );
  }, [enrolledCourseIds]);

  const averageRating = useMemo(() => {
    if (visibleCourses.length === 0) return '0.0';
    const total = visibleCourses.reduce((sum, c) => sum + c.rating, 0);
    return (total / visibleCourses.length).toFixed(1);
  }, [visibleCourses]);

  const resetFilters = () => {
    setSelectedTrack('All');
    setSortMode('featured');
    setSearchTerm('');
  };

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '16px',
        backgroundColor: '#f8fafc',
        padding: '18px',
        boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)',
      }}
    >
      {/* Top Header Bar: Title + Step 2 Device Switcher Buttons */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          borderRadius: '12px',
          padding: '14px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: '#38bdf8',
              marginBottom: '3px',
            }}
          >
            Module 08 • Responsive Course &amp; Photo Gallery
          </div>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#ffffff' }}>
            Viewport Preview Switcher ({activeDeviceConfig.label})
          </h2>
        </div>

        {/* Step 2: 3 Device Buttons (Phone, Tablet, Laptop) */}
        <div
          role="group"
          aria-label="Device viewport switcher"
          style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}
        >
          {DEVICE_ORDER.map((mode) => {
            const cfg = DEVICE_CONFIGS[mode];
            const isSelected = device === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setDevice(mode)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '9px',
                  border: isSelected ? '2px solid #60a5fa' : '1px solid #334155',
                  backgroundColor: isSelected ? '#2563eb' : '#1e293b',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.15s ease',
                }}
              >
                <span>
                  {mode === 'phone' ? '📱' : mode === 'tablet' ? '📲' : '💻'}
                </span>
                <span>{cfg.label}</span>
                <span
                  style={{
                    fontSize: '11px',
                    fontFamily: 'Consolas, monospace',
                    padding: '1px 6px',
                    borderRadius: '999px',
                    backgroundColor: isSelected ? 'rgba(15, 23, 42, 0.35)' : '#0f172a',
                    color: isSelected ? '#fde047' : '#94a3b8',
                  }}
                >
                  {cfg.gridColumns} col
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Metrics & Filter Controls Strip */}
      <div
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '14px 16px',
          marginBottom: '16px',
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
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {TRACK_FILTERS.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '8px',
                    border: active ? '1px solid #2563eb' : '1px solid #cbd5e1',
                    backgroundColor: active ? '#eff6ff' : '#ffffff',
                    color: active ? '#1d4ed8' : '#334155',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  {track}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search title, code, or tag..."
              aria-label="Search courses"
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '12.5px',
                minWidth: '185px',
                backgroundColor: '#ffffff',
                color: '#0f172a',
              }}
            />

            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              aria-label="Sort courses"
              style={{
                padding: '6px 10px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '12.5px',
                fontWeight: 600,
                backgroundColor: '#ffffff',
                color: '#0f172a',
                cursor: 'pointer',
              }}
            >
              <option value="featured">Sort: Featured</option>
              <option value="rating-desc">Sort: Highest Rated</option>
              <option value="duration-asc">Sort: Shortest Duration</option>
            </select>

            <button
              type="button"
              onClick={() => setCompactCards((prev) => !prev)}
              style={{
                padding: '6px 11px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                backgroundColor: compactCards ? '#0f172a' : '#f8fafc',
                color: compactCards ? '#ffffff' : '#334155',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              {compactCards ? 'Compact: ON' : 'Compact: OFF'}
            </button>

            <button
              type="button"
              onClick={() => setShowRulerGuides((prev) => !prev)}
              style={{
                padding: '6px 11px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                backgroundColor: showRulerGuides ? '#eff6ff' : '#f8fafc',
                color: showRulerGuides ? '#1d4ed8' : '#334155',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              {showRulerGuides ? 'Guides: ON' : 'Guides: OFF'}
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '10px',
            paddingTop: '10px',
            borderTop: '1px dashed #e2e8f0',
            fontSize: '12px',
          }}
        >
          <div style={{ backgroundColor: '#f8fafc', padding: '8px 12px', borderRadius: '8px' }}>
            <span style={{ color: '#64748b' }}>Active Frame: </span>
            <strong style={{ color: '#0f172a' }}>
              {activeDeviceConfig.label} ({activeDeviceConfig.frameWidthLabel})
            </strong>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '8px 12px', borderRadius: '8px' }}>
            <span style={{ color: '#64748b' }}>Showing Courses: </span>
            <strong style={{ color: '#2563eb' }}>{visibleCourses.length}</strong>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '8px 12px', borderRadius: '8px' }}>
            <span style={{ color: '#64748b' }}>Avg Rating: </span>
            <strong style={{ color: '#15803d' }}>★ {averageRating}</strong>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '8px 12px', borderRadius: '8px' }}>
            <span style={{ color: '#64748b' }}>Enrolled Load: </span>
            <strong style={{ color: '#7c3aed' }}>
              {enrolledCourseIds.length} courses ({totalWeeklyHours}h/wk)
            </strong>
          </div>
        </div>
      </div>

      {/* Simulated Device Viewport Stage */}
      <div
        style={{
          backgroundColor: '#e2e8f0',
          border: '1px solid #cbd5e1',
          borderRadius: '14px',
          padding: '18px 14px',
          marginBottom: '18px',
        }}
      >
        {/* Viewport Chrome Bar */}
        <div
          style={{
            maxWidth: activeDeviceConfig.maxWidth,
            margin: '0 auto 12px auto',
            backgroundColor: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            padding: '8px 12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            transition: 'max-width 0.25s ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span
              style={{
                fontFamily: 'Consolas, monospace',
                fontSize: '12px',
                fontWeight: 700,
                color: '#0f172a',
                backgroundColor: '#f1f5f9',
                padding: '2px 8px',
                borderRadius: '6px',
              }}
            >
              maxWidth: {activeDeviceConfig.maxWidth}
            </span>
            <span style={{ fontSize: '12px', color: '#475569' }}>
              {activeDeviceConfig.viewportHint}
            </span>
          </div>

          {/* Step 4: Extra "Desktop Info" badge ONLY when device !== 'phone' */}
          {device !== 'phone' && (
            <span
              className="hidden md:inline"
              style={{
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: 800,
                padding: '3px 10px',
                borderRadius: '999px',
                letterSpacing: '0.02em',
              }}
            >
              🖥️ Desktop Info • {activeDeviceConfig.gridColumns}-Column Layout
            </span>
          )}
        </div>

        {/* Constrained Viewport Container (340px phone / 620px tablet / 100% laptop) */}
        <div
          style={{
            maxWidth: activeDeviceConfig.maxWidth,
            margin: '0 auto',
            backgroundColor: '#ffffff',
            border: showRulerGuides ? '2px dashed #3b82f6' : '1px solid #cbd5e1',
            borderRadius: '14px',
            padding: compactCards ? '12px' : '16px',
            transition: 'max-width 0.25s ease',
          }}
        >
          {visibleCourses.length === 0 ? (
            <div
              style={{
                padding: '28px 16px',
                textAlign: 'center',
                backgroundColor: '#f8fafc',
                borderRadius: '10px',
                border: '1px dashed #cbd5e1',
              }}
            >
              <div style={{ fontSize: '24px', marginBottom: '6px' }}>🔎</div>
              <div style={{ fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                No matching courses found
              </div>
              <div style={{ fontSize: '12.5px', color: '#64748b', marginBottom: '12px' }}>
                Try clearing your search filter or switching tracks.
              </div>
              <button
                type="button"
                onClick={resetFilters}
                style={{
                  padding: '7px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            /* Step 3: CSS Grid with 1 col (phone), 2 cols (tablet), 3 cols (laptop) */
            <div
              className={`grid ${activeDeviceConfig.columnClass} gap-4`}
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${activeDeviceConfig.gridColumns}, minmax(0, 1fr))`,
                gap: compactCards ? '10px' : '14px',
              }}
            >
              {visibleCourses.map((course) => {
                const isSaved = savedCourseIds.includes(course.id);
                const isEnrolled = enrolledCourseIds.includes(course.id);
                const isInspected = inspectedCourse.id === course.id;
                const levelColors = getLevelPillColors(course.level);

                return (
                  <article
                    key={course.id}
                    onClick={() => setActiveCourseId(course.id)}
                    style={{
                      backgroundColor: '#ffffff',
                      border: isInspected ? '2px solid #2563eb' : '1px solid #e2e8f0',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      boxShadow: isInspected
                        ? '0 8px 20px rgba(37, 99, 235, 0.14)'
                        : '0 2px 8px rgba(15, 23, 42, 0.04)',
                    }}
                  >
                    <div>
                      {/* Visual Course Banner Header */}
                      <div
                        style={{
                          background: course.accentGradient,
                          padding: compactCards ? '12px' : '15px',
                          color: '#ffffff',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '6px',
                            marginBottom: '6px',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: 'Consolas, monospace',
                              fontSize: '11px',
                              fontWeight: 800,
                              backgroundColor: 'rgba(15, 23, 42, 0.35)',
                              padding: '2px 8px',
                              borderRadius: '999px',
                            }}
                          >
                            {course.code} • {course.track}
                          </span>
                          <span style={{ fontSize: '12px', fontWeight: 800 }}>
                            ★ {course.rating.toFixed(1)}
                          </span>
                        </div>

                        <h3
                          style={{
                            margin: 0,
                            fontSize: compactCards ? '14px' : '15.5px',
                            fontWeight: 800,
                            lineHeight: 1.3,
                          }}
                        >
                          {course.title}
                        </h3>
                        <div style={{ fontSize: '12px', opacity: 0.9, marginTop: '4px' }}>
                          {course.instructor}
                        </div>
                      </div>

                      {/* Card Body */}
                      <div style={{ padding: compactCards ? '11px' : '14px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '6px',
                            flexWrap: 'wrap',
                            marginBottom: '8px',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 800,
                              padding: '2px 8px',
                              borderRadius: '6px',
                              backgroundColor: levelColors.bg,
                              color: levelColors.text,
                              border: `1px solid ${levelColors.border}`,
                            }}
                          >
                            {course.level}
                          </span>

                          <span style={{ fontSize: '11.5px', color: '#475569', fontWeight: 600 }}>
                            {course.durationWeeks} wks • {course.hoursPerWeek}h/wk
                          </span>
                        </div>

                        <p
                          style={{
                            margin: '0 0 10px 0',
                            fontSize: '12.5px',
                            color: '#334155',
                            lineHeight: 1.45,
                          }}
                        >
                          {course.summary}
                        </p>

                        {/* Step 4: Extra "Desktop Info" block visible only when device !== 'phone' */}
                        {device !== 'phone' && (
                          <div
                            className="hidden md:block"
                            style={{
                              backgroundColor: course.badgeBg,
                              border: '1px solid #e2e8f0',
                              borderRadius: '8px',
                              padding: '9px 10px',
                              marginBottom: '10px',
                            }}
                          >
                            <div
                              style={{
                                fontSize: '10.5px',
                                fontWeight: 800,
                                textTransform: 'uppercase',
                                letterSpacing: '0.04em',
                                color: '#1e293b',
                                marginBottom: '5px',
                              }}
                            >
                              Desktop Info • {formatCompactStudents(course.enrolledCount)}
                            </div>
                            <ul
                              style={{
                                margin: 0,
                                paddingLeft: '16px',
                                fontSize: '11.5px',
                                color: '#334155',
                              }}
                            >
                              {course.desktopHighlights.map((point, i) => (
                                <li key={i} style={{ marginBottom: '2px' }}>
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Topic Tags */}
                        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                          {course.tags.map((tag) => (
                            <span
                              key={tag}
                              style={{
                                fontSize: '11px',
                                fontWeight: 600,
                                color: '#475569',
                                backgroundColor: '#f1f5f9',
                                padding: '2px 7px',
                                borderRadius: '6px',
                              }}
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        padding: '10px 14px',
                        backgroundColor: '#f8fafc',
                        borderTop: '1px solid #e2e8f0',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSavedCourse(course.id)}
                        style={{
                          padding: '6px 10px',
                          borderRadius: '7px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: isSaved ? '#fef9c3' : '#ffffff',
                          color: isSaved ? '#854d0e' : '#334155',
                          fontWeight: 700,
                          fontSize: '11.5px',
                          cursor: 'pointer',
                        }}
                      >
                        {isSaved ? '★ Saved' : '☆ Save'}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleEnrollCourse(course.id)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '7px',
                          border: 'none',
                          backgroundColor: isEnrolled ? '#16a34a' : '#2563eb',
                          color: '#ffffff',
                          fontWeight: 700,
                          fontSize: '11.5px',
                          cursor: 'pointer',
                        }}
                      >
                        {isEnrolled ? '✓ Enrolled' : '+ Enroll'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Selected Course Syllabus & Responsive Checklist Panel */}
      <div
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid #cbd5e1',
          borderRadius: '12px',
          padding: '16px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: '16px',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 800,
              textTransform: 'uppercase',
              color: '#2563eb',
              marginBottom: '4px',
            }}
          >
            Selected Course Inspector
          </div>
          <h3 style={{ margin: '0 0 6px 0', fontSize: '16px', fontWeight: 800, color: '#0f172a' }}>
            {inspectedCourse.code}: {inspectedCourse.title}
          </h3>
          <p style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
            {inspectedCourse.summary}
          </p>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
            Syllabus Outline:
          </div>
          <ol style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', color: '#334155' }}>
            {inspectedCourse.syllabusModules.map((modTitle, idx) => (
              <li key={idx} style={{ marginBottom: '4px' }}>
                {modTitle}
              </li>
            ))}
          </ol>
        </div>

        <div
          style={{
            backgroundColor: '#0f172a',
            color: '#e2e8f0',
            borderRadius: '10px',
            padding: '14px',
            fontFamily: 'Consolas, monospace',
            fontSize: '12px',
          }}
        >
          <div style={{ color: '#38bdf8', fontWeight: 800, marginBottom: '8px' }}>
            RESPONSIVE VIEWPORT STATE
          </div>
          <div style={{ marginBottom: '5px' }}>
            device: <strong style={{ color: '#fde047' }}>'{device}'</strong>
          </div>
          <div style={{ marginBottom: '5px' }}>
            maxWidth: <strong style={{ color: '#86efac' }}>'{activeDeviceConfig.maxWidth}'</strong>
          </div>
          <div style={{ marginBottom: '5px' }}>
            columns: <strong style={{ color: '#86efac' }}>{activeDeviceConfig.gridColumns}</strong>
          </div>
          <div style={{ marginBottom: '5px' }}>
            desktopInfoVisible:{' '}
            <strong style={{ color: device !== 'phone' ? '#86efac' : '#fca5a5' }}>
              {String(device !== 'phone')}
            </strong>
          </div>
          <div>
            savedCount: <strong style={{ color: '#c4b5fd' }}>{savedCourseIds.length}</strong> •
            enrolledCount: <strong style={{ color: '#c4b5fd' }}>{enrolledCourseIds.length}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mod08_StudentWorkspace;