import React, { useState, useEffect, useCallback, useMemo } from 'react';

export type MediaKind = 'all' | 'food' | 'movie';
export type BadgeTone = 'available' | 'trending' | 'limited' | 'soldout';
export type SortOption = 'featured' | 'rating-desc' | 'price-asc' | 'price-desc';

export interface StudentReview {
  id: string;
  author: string;
  department: string;
  rating: number;
  comment: string;
  timestamp: string;
}

export interface ExplorerItem {
  id: string;
  kind: 'food' | 'movie';
  title: string;
  subtitle: string;
  category: string;
  badgeText: string;
  badgeTone: BadgeTone;
  rating: number;
  reviewCount: number;
  priceOrPass: number;
  metaPrimary: string;
  metaSecondary: string;
  venueOrKitchen: string;
  description: string;
  highlights: string[];
  tags: string[];
  accentStart: string;
  accentEnd: string;
  reviews: StudentReview[];
}

export interface BagEntry {
  item: ExplorerItem;
  quantity: number;
}

export interface RouteSnapshot {
  selectedItemId: string | null;
  mediaKind: MediaKind;
  category: string;
  selectedTag: string;
  searchQuery: string;
  sortBy: SortOption;
  url: string;
}

export interface UseFetchState<T> {
  data: T | null;
  loading: boolean;
  error: string;
  refetch: () => void;
}

const BADGE_STYLE_MAP: Record<
  BadgeTone,
  { bg: string; color: string; border: string; dot: string }
> = {
  available: {
    bg: '#dcfce7',
    color: '#166534',
    border: '#86efac',
    dot: '#16a34a',
  },
  trending: {
    bg: '#dbeafe',
    color: '#1e40af',
    border: '#93c5fd',
    dot: '#2563eb',
  },
  limited: {
    bg: '#fef3c7',
    color: '#92400e',
    border: '#fcd34d',
    dot: '#d97706',
  },
  soldout: {
    bg: '#fee2e2',
    color: '#991b1b',
    border: '#fca5a5',
    dot: '#dc2626',
  },
};

const INITIAL_CATALOG_ITEMS: ExplorerItem[] = [
  {
    id: 'fd-101',
    kind: 'food',
    title: 'Crispy Masala Dosa & Filter Kaapi',
    subtitle: 'South Indian Classic • Crisp Lentil Crepe',
    category: 'Street & Tiffin',
    badgeText: 'Available',
    badgeTone: 'available',
    rating: 4.9,
    reviewCount: 318,
    priceOrPass: 85,
    metaPrimary: 'Prep: 10 mins',
    metaSecondary: '420 kcal',
    venueOrKitchen: 'Campus Tiffin Hall A',
    description:
      'Golden fermented rice-and-lentil crepe folded around spiced potato masala, served with coconut chutney, sambar, and frothy decoction coffee.',
    highlights: [
      'Stone-ground batter fermented naturally',
      'Freshly grated coconut & roasted sambar',
      'Includes hot filter coffee pairing',
    ],
    tags: ['South Indian', 'Vegetarian', 'Breakfast'],
    accentStart: '#ea580c',
    accentEnd: '#f59e0b',
    reviews: [
      {
        id: 'rev-1',
        author: 'Rohan M.',
        department: 'ISE • 3rd Yr',
        rating: 5,
        comment: 'Crisp edges even during peak morning rush, and the filter coffee hits right.',
        timestamp: 'Today • 09:15 AM',
      },
      {
        id: 'rev-2',
        author: 'Neha K.',
        department: 'CSE • 2nd Yr',
        rating: 5,
        comment: 'Best value breakfast combo on campus before morning labs.',
        timestamp: 'Yesterday',
      },
    ],
  },
  {
    id: 'mv-201',
    kind: 'movie',
    title: 'Neon Horizon: Orbital Drift',
    subtitle: 'Sci-Fi Thriller • IMAX Laser 3D',
    category: 'Sci-Fi & Action',
    badgeText: 'Trending',
    badgeTone: 'trending',
    rating: 4.8,
    reviewCount: 512,
    priceOrPass: 260,
    metaPrimary: '2h 28m • PG-13',
    metaSecondary: '7:30 PM Show',
    venueOrKitchen: 'Auditorium 01 • Laser 3D',
    description:
      'An orbital salvage engineer uncovers a rogue relay station drifting above low Earth orbit while racing against a failing life-support core.',
    highlights: [
      'Shot for large-format IMAX screens',
      'Spatial Dolby Atmos orbital soundscape',
      'Evening & late-night auditorium slots',
    ],
    tags: ['Sci-Fi', 'IMAX 3D', 'Thriller'],
    accentStart: '#2563eb',
    accentEnd: '#4f46e5',
    reviews: [
      {
        id: 'rev-3',
        author: 'Karthik S.',
        department: 'ECE • 4th Yr',
        rating: 5,
        comment: 'The orbital station sequences in Laser 3D are unreal—sit center-back for sound.',
        timestamp: '2 days ago',
      },
    ],
  },
  {
    id: 'fd-102',
    kind: 'food',
    title: 'Smoky Paneer Tikka Brioche Bowl',
    subtitle: 'Char-Grilled Cottage Cheese & Rice',
    category: 'Bowls & Mains',
    badgeText: 'Limited',
    badgeTone: 'limited',
    rating: 4.7,
    reviewCount: 194,
    priceOrPass: 165,
    metaPrimary: 'Prep: 15 mins',
    metaSecondary: '560 kcal',
    venueOrKitchen: 'Grill & Grain Counter',
    description:
      'Tandoor-charred paneer cubes glazed with mild smoked paprika butter over saffron pilaf, pickled onions, and mint yogurt.',
    highlights: [
      'High-protein cottage cheese cubes',
      'Balanced spice with herb mint dip',
      'Packed in spill-resistant meal box',
    ],
    tags: ['High Protein', 'Bowls', 'Grill'],
    accentStart: '#c2410c',
    accentEnd: '#e11d48',
    reviews: [
      {
        id: 'rev-4',
        author: 'Divya P.',
        department: 'ISE • 3rd Yr',
        rating: 5,
        comment: 'Filling lunch bowl with nice smoky flavor; grab it before 2 PM.',
        timestamp: '3 days ago',
      },
    ],
  },
  {
    id: 'mv-202',
    kind: 'movie',
    title: 'Echoes of the Glass Harbor',
    subtitle: 'Mystery Drama • Dolby Atmos',
    category: 'Drama & Mystery',
    badgeText: 'Available',
    badgeTone: 'available',
    rating: 4.6,
    reviewCount: 245,
    priceOrPass: 210,
    metaPrimary: '2h 06m • PG-13',
    metaSecondary: '9:15 PM Show',
    venueOrKitchen: 'Auditorium 02 • Atmos',
    description:
      'A coastal archivist reconstructs a decade-old harbor broadcast from salvaged studio tapes as a quiet seaside town prepares for a storm.',
    highlights: [
      'Award-winning cinematography & score',
      'Crisp dialogue mix in Dolby Atmos',
      'Subtitled evening screening available',
    ],
    tags: ['Mystery', 'Drama', 'Atmos'],
    accentStart: '#0f766e',
    accentEnd: '#0284c7',
    reviews: [
      {
        id: 'rev-5',
        author: 'Aarav V.',
        department: 'AI&ML • 2nd Yr',
        rating: 4,
        comment: 'Slow-burn mystery with great atmosphere and zero cheap jump scares.',
        timestamp: '4 days ago',
      },
    ],
  },
  {
    id: 'fd-103',
    kind: 'food',
    title: 'Truffle Cheddar Nachos & Churro Bites',
    subtitle: 'Shareable Cinema Snack Combo',
    category: 'Snacks & Combos',
    badgeText: 'Trending',
    badgeTone: 'trending',
    rating: 4.8,
    reviewCount: 389,
    priceOrPass: 145,
    metaPrimary: 'Prep: 8 mins',
    metaSecondary: '610 kcal',
    venueOrKitchen: 'Concession Express',
    description:
      'Crunchy corn tortilla chips topped with warm cheddar queso, jalapeños, and pico de gallo, paired with cinnamon-sugar churro bites.',
    highlights: [
      'Ideal for duo or group movie sessions',
      'Warm cheese dip served on the side',
      'Sweet & savory snack pairing',
    ],
    tags: ['Snacks', 'Combo', 'Cheesy'],
    accentStart: '#7c3aed',
    accentEnd: '#db2777',
    reviews: [
      {
        id: 'rev-6',
        author: 'Meera R.',
        department: 'ISE • 3rd Yr',
        rating: 5,
        comment: 'Easy to share between two people and churros stayed warm.',
        timestamp: '5 days ago',
      },
    ],
  },
  {
    id: 'mv-203',
    kind: 'movie',
    title: 'Midnight Signal: Zero Latency',
    subtitle: 'Cyberpunk Action • ScreenX',
    category: 'Sci-Fi & Action',
    badgeText: 'Sold Out',
    badgeTone: 'soldout',
    rating: 4.5,
    reviewCount: 176,
    priceOrPass: 240,
    metaPrimary: '2h 14m • UA 16+',
    metaSecondary: '10:45 PM Show',
    venueOrKitchen: 'Auditorium 03 • ScreenX',
    description:
      'Underground network couriers race through a rain-slicked megacity to deliver an unencrypted key before midnight lockdown.',
    highlights: [
      'High-tempo synth score & chase sequences',
      'Late-night screening slots fill fast',
      'Check waitlist or alternate showtimes',
    ],
    tags: ['Cyberpunk', 'Action', 'Night Show'],
    accentStart: '#334155',
    accentEnd: '#0f172a',
    reviews: [
      {
        id: 'rev-7',
        author: 'Siddharth N.',
        department: 'CSE • 4th Yr',
        rating: 4,
        comment: 'Fast pacing and great visuals, though the late slot books out quickly.',
        timestamp: '1 week ago',
      },
    ],
  },
];

const CATEGORIES = [
  'All',
  'Street & Tiffin',
  'Bowls & Mains',
  'Snacks & Combos',
  'Sci-Fi & Action',
  'Drama & Mystery',
];

function buildSimulatedUrl(
  selectedItemId: string | null,
  mediaKind: MediaKind,
  category: string,
  selectedTag: string,
  searchQuery: string,
  sortBy: SortOption
): string {
  if (selectedItemId) {
    return `/items/${selectedItemId}`;
  }
  const params = new URLSearchParams();
  if (mediaKind !== 'all') params.set('type', mediaKind);
  if (category !== 'All') params.set('category', category);
  if (selectedTag) params.set('tag', selectedTag);
  if (searchQuery.trim()) params.set('q', searchQuery.trim());
  if (sortBy !== 'featured') params.set('sort', sortBy);
  const qs = params.toString();
  return qs ? `/items?${qs}` : '/items';
}

function simulateCatalogRequest(
  shouldFail: boolean,
  sourceData: ExplorerItem[]
): Promise<ExplorerItem[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Catalog service temporarily unreachable (HTTP 503).'));
      } else {
        resolve(sourceData);
      }
    }, 450);
  });
}

// 1. Reusable useFetch hook with loading, error, and success states + refetch
export function useFetch<T>(
  fetcher: () => Promise<T>,
  deps: React.DependencyList = []
): UseFetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [trigger, setTrigger] = useState<number>(0);

  const refetch = useCallback(() => {
    setTrigger((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let active = true;

    const execute = async () => {
      setLoading(true);
      setError('');

      try {
        const result = await fetcher();
        if (active) {
          setData(result);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unexpected fetch error');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    execute();

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger, ...deps]);

  return { data, loading, error, refetch };
}

// 3. Colored <Badge /> component backed by style dictionary
export const Badge: React.FC<{ label: string; tone: BadgeTone }> = ({
  label,
  tone,
}) => {
  const style = BADGE_STYLE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: style.bg,
        color: style.color,
        border: `1px solid ${style.border}`,
        padding: '3px 10px',
        borderRadius: '999px',
        fontSize: '11.5px',
        fontWeight: 800,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        lineHeight: 1.2,
      }}
    >
      <span
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '999px',
          backgroundColor: style.dot,
        }}
      />
      {label}
    </span>
  );
};

export const Mod10_StudentWorkspace: React.FC = () => {
  const [catalogStore, setCatalogStore] = useState<ExplorerItem[]>(INITIAL_CATALOG_ITEMS);
  const [simulateError, setSimulateError] = useState<boolean>(false);

  // Navigation & filter state
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [mediaKind, setMediaKind] = useState<MediaKind>('all');
  const [category, setCategory] = useState<string>('All');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // History stack for Back / Forward simulation
  const initialUrl = buildSimulatedUrl(null, 'all', 'All', '', '', 'featured');
  const [historyStack, setHistoryStack] = useState<RouteSnapshot[]>([
    {
      selectedItemId: null,
      mediaKind: 'all',
      category: 'All',
      selectedTag: '',
      searchQuery: '',
      sortBy: 'featured',
      url: initialUrl,
    },
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  // Bag, promo & review composer state
  const [bag, setBag] = useState<Record<string, BagEntry>>({
    'fd-101': { item: INITIAL_CATALOG_ITEMS[0], quantity: 1 },
  });
  const [showBagPanel, setShowBagPanel] = useState<boolean>(false);
  const [promoInput, setPromoInput] = useState<string>('');
  const [promoApplied, setPromoApplied] = useState<boolean>(false);
  const [reviewAuthor, setReviewAuthor] = useState<string>('');
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');
  const [actionNotice, setActionNotice] = useState<string>('');

  const fetcher = useCallback(
    () => simulateCatalogRequest(simulateError, catalogStore),
    [simulateError, catalogStore]
  );

  const { data: items, loading, error, refetch } = useFetch<ExplorerItem[]>(
    fetcher,
    [simulateError]
  );

  const simulatedUrl = useMemo(
    () =>
      buildSimulatedUrl(
        selectedItemId,
        mediaKind,
        category,
        selectedTag,
        searchQuery,
        sortBy
      ),
    [selectedItemId, mediaKind, category, selectedTag, searchQuery, sortBy]
  );

  const pushRouteSnapshot = useCallback(
    (next: {
      selectedItemId: string | null;
      mediaKind: MediaKind;
      category: string;
      selectedTag: string;
      searchQuery: string;
      sortBy: SortOption;
    }) => {
      const nextUrl = buildSimulatedUrl(
        next.selectedItemId,
        next.mediaKind,
        next.category,
        next.selectedTag,
        next.searchQuery,
        next.sortBy
      );

      setHistoryStack((prev) => {
        const current = prev[historyIndex];
        if (current && current.url === nextUrl) {
          return prev;
        }
        const truncated = prev.slice(0, historyIndex + 1);
        const updated = [...truncated, { ...next, url: nextUrl }];
        setHistoryIndex(updated.length - 1);
        return updated;
      });
    },
    [historyIndex]
  );

  const applyRouteSnapshot = (snap: RouteSnapshot) => {
    setSelectedItemId(snap.selectedItemId);
    setMediaKind(snap.mediaKind);
    setCategory(snap.category);
    setSelectedTag(snap.selectedTag);
    setSearchQuery(snap.searchQuery);
    setSortBy(snap.sortBy);
  };

  const handleGoBack = () => {
    if (selectedItemId !== null) {
      setSelectedItemId(null);
      pushRouteSnapshot({
        selectedItemId: null,
        mediaKind,
        category,
        selectedTag,
        searchQuery,
        sortBy,
      });
      return;
    }
    if (historyIndex > 0) {
      const nextIdx = historyIndex - 1;
      setHistoryIndex(nextIdx);
      applyRouteSnapshot(historyStack[nextIdx]);
    }
  };

  const handleGoForward = () => {
    if (historyIndex < historyStack.length - 1) {
      const nextIdx = historyIndex + 1;
      setHistoryIndex(nextIdx);
      applyRouteSnapshot(historyStack[nextIdx]);
    }
  };

  const openItemDetail = (itemId: string) => {
    setSelectedItemId(itemId);
    pushRouteSnapshot({
      selectedItemId: itemId,
      mediaKind,
      category,
      selectedTag,
      searchQuery,
      sortBy,
    });
  };

  const allTags = useMemo(() => {
    const set = new Set<string>();
    (items ?? catalogStore).forEach((item) => item.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [items, catalogStore]);

  const filteredItems = useMemo(() => {
    const source = items ?? catalogStore;
    const q = searchQuery.trim().toLowerCase();

    const matches = source.filter((item) => {
      const kindOk = mediaKind === 'all' || item.kind === mediaKind;
      const catOk = category === 'All' || item.category === category;
      const tagOk = !selectedTag || item.tags.includes(selectedTag);
      const searchOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.venueOrKitchen.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return kindOk && catOk && tagOk && searchOk;
    });

    if (sortBy === 'rating-desc') {
      return [...matches].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === 'price-asc') {
      return [...matches].sort((a, b) => a.priceOrPass - b.priceOrPass);
    }
    if (sortBy === 'price-desc') {
      return [...matches].sort((a, b) => b.priceOrPass - a.priceOrPass);
    }
    return matches;
  }, [items, catalogStore, mediaKind, category, selectedTag, searchQuery, sortBy]);

  const selectedItem = useMemo(() => {
    if (!selectedItemId) return null;
    const source = items ?? catalogStore;
    return source.find((item) => item.id === selectedItemId) ?? null;
  }, [selectedItemId, items, catalogStore]);

  const bagEntries = useMemo(() => Object.values(bag), [bag]);

  const bagCount = useMemo(
    () => bagEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [bagEntries]
  );

  const bagSubtotal = useMemo(
    () =>
      bagEntries.reduce(
        (sum, entry) => sum + entry.item.priceOrPass * entry.quantity,
        0
      ),
    [bagEntries]
  );

  const bagDiscount = useMemo(
    () => (promoApplied ? Math.round(bagSubtotal * 0.1) : 0),
    [promoApplied, bagSubtotal]
  );

  const bagFinalTotal = Math.max(0, bagSubtotal - bagDiscount);

  const adjustBagQuantity = (item: ExplorerItem, delta: number) => {
    if (item.badgeTone === 'soldout' && delta > 0) {
      setActionNotice(`"${item.title}" is currently Sold Out.`);
      return;
    }

    setBag((prev) => {
      const currentQty = prev[item.id]?.quantity ?? 0;
      const nextQty = currentQty + delta;
      const copy = { ...prev };

      if (nextQty <= 0) {
        delete copy[item.id];
        setActionNotice(`Removed "${item.title}" from your picks bag.`);
      } else {
        copy[item.id] = { item, quantity: nextQty };
        setActionNotice(
          delta > 0
            ? `Added "${item.title}" (×${nextQty}) to your picks bag.`
            : `Updated "${item.title}" quantity to ×${nextQty}.`
        );
      }
      return copy;
    });
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = promoInput.trim().toUpperCase();
    if (normalized === 'CAMPUS10' || normalized === 'STUDENT10') {
      setPromoApplied(true);
      setActionNotice(`Promo code "${normalized}" applied (10% off).`);
    } else {
      setPromoApplied(false);
      setActionNotice('Try student promo code CAMPUS10 for 10% off.');
    }
  };

  const handleCheckout = () => {
    if (bagCount === 0) return;
    setActionNotice(
      `Confirmed reservation for ${bagCount} item(s) • Total paid: ₹${bagFinalTotal}.`
    );
    setBag({});
    setPromoApplied(false);
    setPromoInput('');
    setShowBagPanel(false);
  };

  const handleAddReview = (e: React.FormEvent, itemId: string) => {
    e.preventDefault();
    const trimmedComment = reviewComment.trim();
    if (!trimmedComment) return;

    const newReview: StudentReview = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim() || 'Student Reviewer',
      department: 'Campus Member',
      rating: reviewRating,
      comment: trimmedComment,
      timestamp: 'Just now',
    };

    setCatalogStore((prev) =>
      prev.map((entry) => {
        if (entry.id !== itemId) return entry;
        const nextReviews = [newReview, ...entry.reviews];
        const nextCount = entry.reviewCount + 1;
        const avg =
          nextReviews.reduce((acc, r) => acc + r.rating, 0) / nextReviews.length;
        return {
          ...entry,
          reviewCount: nextCount,
          rating: Math.round(avg * 10) / 10,
          reviews: nextReviews,
        };
      })
    );

    setReviewComment('');
    setReviewAuthor('');
    setReviewRating(5);
    setActionNotice('Submitted your student review.');
  };

  const resetAllFilters = () => {
    setSelectedItemId(null);
    setMediaKind('all');
    setCategory('All');
    setSelectedTag('');
    setSearchQuery('');
    setSortBy('featured');
    pushRouteSnapshot({
      selectedItemId: null,
      mediaKind: 'all',
      category: 'All',
      selectedTag: '',
      searchQuery: '',
      sortBy: 'featured',
    });
  };

  const canGoBack = selectedItemId !== null || historyIndex > 0;
  const canGoForward = selectedItemId === null && historyIndex < historyStack.length - 1;

  return (
    <div
      style={{
        border: '1px solid #cbd5e1',
        borderRadius: '16px',
        overflow: 'hidden',
        backgroundColor: '#ffffff',
        boxShadow: '0 14px 36px rgba(15, 23, 42, 0.08)',
      }}
    >
      {/* Top Header + History Controls + Simulated URL Bar + Bag */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          padding: '14px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={handleGoBack}
            disabled={!canGoBack}
            title="Navigate back"
            style={{
              padding: '6px 10px',
              borderRadius: '8px',
              border: '1px solid #334155',
              backgroundColor: canGoBack ? '#1e293b' : '#0f172a',
              color: canGoBack ? '#f8fafc' : '#64748b',
              fontWeight: 800,
              fontSize: '12px',
              cursor: canGoBack ? 'pointer' : 'not-allowed',
            }}
          >
            ←
          </button>
          <button
            type="button"
            onClick={handleGoForward}
            disabled={!canGoForward}
            title="Navigate forward"
            style={{
              padding: '6px 10px',
              borderRadius: '8px',
              border: '1px solid #334155',
              backgroundColor: canGoForward ? '#1e293b' : '#0f172a',
              color: canGoForward ? '#f8fafc' : '#64748b',
              fontWeight: 800,
              fontSize: '12px',
              cursor: canGoForward ? 'pointer' : 'not-allowed',
            }}
          >
            →
          </button>
          <div style={{ marginLeft: '4px' }}>
            <div style={{ fontSize: '16px', fontWeight: 800 }}>
              🍽️🎬 Food &amp; Movie Explorer Pro
            </div>
            <div style={{ fontSize: '11.5px', color: '#94a3b8' }}>
              History step {historyIndex + 1} of {historyStack.length}
            </div>
          </div>
        </div>

        {/* Simulated URL Bar */}
        <div
          style={{
            backgroundColor: '#020617',
            border: '1px solid #334155',
            borderRadius: '9px',
            padding: '7px 13px',
            fontFamily: 'Consolas, monospace',
            fontSize: '12.5px',
            color: '#94a3b8',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            maxWidth: '100%',
            overflowX: 'auto',
          }}
        >
          <span style={{ color: '#22c55e', fontWeight: 700 }}>GET</span>
          <span style={{ color: '#38bdf8' }}>campus.local</span>
          <strong style={{ color: '#fde047' }}>{simulatedUrl}</strong>
        </div>

        <button
          type="button"
          onClick={() => setShowBagPanel((prev) => !prev)}
          style={{
            padding: '8px 14px',
            borderRadius: '9px',
            border: '1px solid #475569',
            backgroundColor: showBagPanel ? '#2563eb' : '#1e293b',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: '12.5px',
            cursor: 'pointer',
          }}
        >
          🧺 Picks Bag ({bagCount}) • ₹{bagFinalTotal}
        </button>
      </div>

      {/* Search + Sort + Fetch Controls */}
      <div
        style={{
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          padding: '14px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '11px',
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
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', flex: 1 }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                const nextQ = e.target.value;
                setSelectedItemId(null);
                setSearchQuery(nextQ);
                pushRouteSnapshot({
                  selectedItemId: null,
                  mediaKind,
                  category,
                  selectedTag,
                  searchQuery: nextQ,
                  sortBy,
                });
              }}
              placeholder="Search dishes, movies, venues, or tags..."
              aria-label="Search food and movies"
              style={{
                padding: '8px 13px',
                borderRadius: '9px',
                border: '1px solid #cbd5e1',
                fontSize: '13px',
                minWidth: '210px',
                flex: '1 1 230px',
                backgroundColor: '#ffffff',
                color: '#0f172a',
              }}
            />

            <select
              value={sortBy}
              onChange={(e) => {
                const nextSort = e.target.value as SortOption;
                setSortBy(nextSort);
                pushRouteSnapshot({
                  selectedItemId,
                  mediaKind,
                  category,
                  selectedTag,
                  searchQuery,
                  sortBy: nextSort,
                });
              }}
              aria-label="Sort items"
              style={{
                padding: '8px 12px',
                borderRadius: '9px',
                border: '1px solid #cbd5e1',
                fontSize: '12.5px',
                fontWeight: 700,
                backgroundColor: '#ffffff',
                color: '#0f172a',
                cursor: 'pointer',
              }}
            >
              <option value="featured">Sort: Featured</option>
              <option value="rating-desc">Sort: Highest Rated</option>
              <option value="price-asc">Sort: Price Low → High</option>
              <option value="price-desc">Sort: Price High → Low</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => {
                setSimulateError(false);
                refetch();
              }}
              disabled={loading}
              style={{
                padding: '8px 13px',
                borderRadius: '9px',
                border: 'none',
                backgroundColor: loading ? '#93c5fd' : '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '12px',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              🔄 Refetch
            </button>

            <button
              type="button"
              onClick={() => {
                setSimulateError(true);
                setSelectedItemId(null);
                refetch();
              }}
              disabled={loading}
              style={{
                padding: '8px 13px',
                borderRadius: '9px',
                border: '1px solid #fca5a5',
                backgroundColor: '#fef2f2',
                color: '#b91c1c',
                fontWeight: 700,
                fontSize: '12px',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              💥 Simulate Error
            </button>
          </div>
        </div>

        {/* Media Type + Category Filter Pills */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {(
              [
                { id: 'all', label: 'All Items' },
                { id: 'food', label: '🍽️ Food' },
                { id: 'movie', label: '🎬 Movies' },
              ] as const
            ).map((tab) => {
              const active = mediaKind === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSelectedItemId(null);
                    setMediaKind(tab.id);
                    pushRouteSnapshot({
                      selectedItemId: null,
                      mediaKind: tab.id,
                      category,
                      selectedTag,
                      searchQuery,
                      sortBy,
                    });
                  }}
                  style={{
                    padding: '6px 13px',
                    borderRadius: '8px',
                    border: active ? '1px solid #2563eb' : '1px solid #cbd5e1',
                    backgroundColor: active ? '#2563eb' : '#ffffff',
                    color: active ? '#ffffff' : '#334155',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedItemId(null);
                    setCategory(cat);
                    pushRouteSnapshot({
                      selectedItemId: null,
                      mediaKind,
                      category: cat,
                      selectedTag,
                      searchQuery,
                      sortBy,
                    });
                  }}
                  style={{
                    padding: '5px 11px',
                    borderRadius: '999px',
                    border: active ? '1px solid #2563eb' : '1px solid #cbd5e1',
                    backgroundColor: active ? '#eff6ff' : '#ffffff',
                    color: active ? '#1d4ed8' : '#475569',
                    fontWeight: 700,
                    fontSize: '11.5px',
                    cursor: 'pointer',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clickable Tag Strip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#64748b' }}>
            Tags:
          </span>
          {allTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  const nextTag = active ? '' : tag;
                  setSelectedItemId(null);
                  setSelectedTag(nextTag);
                  pushRouteSnapshot({
                    selectedItemId: null,
                    mediaKind,
                    category,
                    selectedTag: nextTag,
                    searchQuery,
                    sortBy,
                  });
                }}
                style={{
                  padding: '3px 9px',
                  borderRadius: '6px',
                  border: active ? '1px solid #0f172a' : '1px solid #e2e8f0',
                  backgroundColor: active ? '#0f172a' : '#ffffff',
                  color: active ? '#ffffff' : '#475569',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expandable Picks Bag Drawer */}
      {showBagPanel && (
        <div
          style={{
            backgroundColor: '#eff6ff',
            borderBottom: '1px solid #bfdbfe',
            padding: '15px 18px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '10px',
            }}
          >
            <strong style={{ fontSize: '14px', color: '#1e3a8a' }}>
              🧺 Picks Bag ({bagCount} item{bagCount === 1 ? '' : 's'})
            </strong>
            <button
              type="button"
              onClick={() => setShowBagPanel(false)}
              style={{
                padding: '5px 11px',
                borderRadius: '8px',
                border: '1px solid #93c5fd',
                backgroundColor: '#ffffff',
                color: '#1e3a8a',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Close Bag
            </button>
          </div>

          {bagEntries.length === 0 ? (
            <div style={{ fontSize: '12.5px', color: '#475569' }}>
              Your picks bag is empty. Add any available food item or movie pass below.
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px' }}>
                {bagEntries.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #dbeafe',
                      borderRadius: '9px',
                      padding: '9px 12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '8px',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '13px', color: '#0f172a' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '11.5px', color: '#64748b' }}>
                        ₹{item.priceOrPass} each • Line total:{' '}
                        <strong>₹{item.priceOrPass * quantity}</strong>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <button
                        type="button"
                        onClick={() => adjustBagQuantity(item, -1)}
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '6px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#f8fafc',
                          fontWeight: 800,
                          cursor: 'pointer',
                        }}
                      >
                        −
                      </button>
                      <span style={{ fontWeight: 800, fontSize: '13px', minWidth: '20px', textAlign: 'center' }}>
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustBagQuantity(item, 1)}
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '6px',
                          border: 'none',
                          backgroundColor: '#2563eb',
                          color: '#ffffff',
                          fontWeight: 800,
                          cursor: 'pointer',
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '10px',
                  paddingTop: '10px',
                  borderTop: '1px solid #bfdbfe',
                }}
              >
                <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '6px' }}>
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo (CAMPUS10)"
                    style={{
                      padding: '6px 10px',
                      borderRadius: '7px',
                      border: '1px solid #93c5fd',
                      fontSize: '12px',
                      backgroundColor: '#ffffff',
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: '6px 11px',
                      borderRadius: '7px',
                      border: '1px solid #2563eb',
                      backgroundColor: '#ffffff',
                      color: '#1d4ed8',
                      fontWeight: 700,
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    Apply
                  </button>
                </form>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <div style={{ fontSize: '13px', color: '#0f172a' }}>
                    {promoApplied && (
                      <span style={{ color: '#15803d', fontWeight: 700, marginRight: '8px' }}>
                        -₹{bagDiscount} off
                      </span>
                    )}
                    Total: <strong>₹{bagFinalTotal}</strong>
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckout}
                    style={{
                      padding: '8px 15px',
                      borderRadius: '8px',
                      border: 'none',
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      fontWeight: 700,
                      fontSize: '12.5px',
                      cursor: 'pointer',
                    }}
                  >
                    Confirm Reservation
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Main Content Area */}
      <div style={{ padding: '18px' }}>
        {actionNotice && (
          <div
            style={{
              backgroundColor: '#f0fdf4',
              border: '1px solid #bbf7d0',
              color: '#166534',
              borderRadius: '9px',
              padding: '9px 13px',
              fontSize: '12.5px',
              fontWeight: 600,
              marginBottom: '14px',
            }}
          >
            {actionNotice}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '14px',
            }}
          >
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                }}
              >
                <div
                  style={{
                    height: '14px',
                    width: '45%',
                    backgroundColor: '#cbd5e1',
                    borderRadius: '4px',
                    marginBottom: '10px',
                  }}
                />
                <div
                  style={{
                    height: '18px',
                    width: '82%',
                    backgroundColor: '#cbd5e1',
                    borderRadius: '4px',
                    marginBottom: '8px',
                  }}
                />
                <div
                  style={{
                    height: '13px',
                    width: '65%',
                    backgroundColor: '#e2e8f0',
                    borderRadius: '4px',
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            style={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: '12px',
              padding: '24px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '28px', marginBottom: '6px' }}>⚠️</div>
            <h3 style={{ margin: '0 0 6px 0', color: '#991b1b', fontSize: '16px', fontWeight: 800 }}>
              Could Not Load Explorer Catalog
            </h3>
            <p style={{ margin: '0 0 14px 0', fontSize: '13.5px', color: '#7f1d1d' }}>
              {error}
            </p>
            <button
              type="button"
              onClick={() => {
                setSimulateError(false);
                refetch();
              }}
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
              🔄 Retry Fetch
            </button>
          </div>
        )}

        {/* 4. Detail View (/items/:id) with "← Back" button & Reviews */}
        {!loading && !error && selectedItem && (
          <div
            style={{
              border: '1px solid #cbd5e1',
              borderRadius: '14px',
              overflow: 'hidden',
              backgroundColor: '#f8fafc',
            }}
          >
            <div
              style={{
                background: `linear-gradient(135deg, ${selectedItem.accentStart} 0%, ${selectedItem.accentEnd} 100%)`,
                color: '#ffffff',
                padding: '18px 20px',
              }}
            >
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
                <button
                  type="button"
                  onClick={handleGoBack}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.35)',
                    backgroundColor: 'rgba(15, 23, 42, 0.35)',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                >
                  ← Back
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <code
                    style={{
                      fontSize: '12px',
                      backgroundColor: 'rgba(15, 23, 42, 0.45)',
                      color: '#f8fafc',
                      padding: '3px 9px',
                      borderRadius: '6px',
                    }}
                  >
                    /items/{selectedItem.id}
                  </code>
                  <Badge label={selectedItem.badgeText} tone={selectedItem.badgeTone} />
                </div>
              </div>

              <div style={{ fontSize: '11.5px', fontWeight: 800, opacity: 0.9, marginBottom: '4px' }}>
                {selectedItem.kind === 'food' ? '🍽️ FOOD ITEM' : '🎬 MOVIE PASS'} •{' '}
                {selectedItem.category}
              </div>
              <h2 style={{ margin: '0 0 4px 0', fontSize: '23px', fontWeight: 800 }}>
                {selectedItem.title}
              </h2>
              <div style={{ fontSize: '13.5px', opacity: 0.92 }}>
                {selectedItem.subtitle} • {selectedItem.venueOrKitchen}
              </div>
            </div>

            <div style={{ padding: '20px' }}>
              <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#334155', lineHeight: 1.6 }}>
                {selectedItem.description}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '10px',
                  marginBottom: '16px',
                }}
              >
                <div style={{ backgroundColor: '#ffffff', padding: '11px 13px', borderRadius: '9px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>PRICE / PASS</div>
                  <div style={{ fontSize: '17px', fontWeight: 800, color: '#0f172a' }}>
                    ₹{selectedItem.priceOrPass}
                  </div>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '11px 13px', borderRadius: '9px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>STUDENT RATING</div>
                  <div style={{ fontSize: '17px', fontWeight: 800, color: '#15803d' }}>
                    ★ {selectedItem.rating.toFixed(1)} ({selectedItem.reviewCount})
                  </div>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '11px 13px', borderRadius: '9px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>DETAILS</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', marginTop: '3px' }}>
                    {selectedItem.metaPrimary} • {selectedItem.metaSecondary}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                  Highlights:
                </div>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#334155' }}>
                  {selectedItem.highlights.map((h, i) => (
                    <li key={i} style={{ marginBottom: '4px' }}>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <button
                  type="button"
                  onClick={() => adjustBagQuantity(selectedItem, 1)}
                  disabled={selectedItem.badgeTone === 'soldout'}
                  style={{
                    padding: '9px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor:
                      selectedItem.badgeTone === 'soldout' ? '#94a3b8' : '#2563eb',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor:
                      selectedItem.badgeTone === 'soldout' ? 'not-allowed' : 'pointer',
                  }}
                >
                  {selectedItem.badgeTone === 'soldout'
                    ? 'Sold Out'
                    : `+ Add to Picks Bag (₹${selectedItem.priceOrPass})`}
                </button>
              </div>

              {/* Student Reviews & Add Review Form */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '16px',
                }}
              >
                <h3 style={{ margin: '0 0 12px 0', fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>
                  Student Reviews ({selectedItem.reviews.length} shown • {selectedItem.reviewCount} total)
                </h3>

                <form
                  onSubmit={(e) => handleAddReview(e, selectedItem.id)}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                    gap: '8px',
                    marginBottom: '14px',
                    paddingBottom: '14px',
                    borderBottom: '1px dashed #e2e8f0',
                  }}
                >
                  <input
                    type="text"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Your name (optional)"
                    style={{
                      padding: '7px 10px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      fontSize: '12.5px',
                    }}
                  />

                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    aria-label="Rating score"
                    style={{
                      padding: '7px 10px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      backgroundColor: '#ffffff',
                    }}
                  >
                    <option value={5}>★★★★★ (5 / 5)</option>
                    <option value={4}>★★★★☆ (4 / 5)</option>
                    <option value={3}>★★★☆☆ (3 / 5)</option>
                    <option value={2}>★★☆☆☆ (2 / 5)</option>
                    <option value={1}>★☆☆☆☆ (1 / 5)</option>
                  </select>

                  <input
                    type="text"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Write a quick review..."
                    style={{
                      padding: '7px 10px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      fontSize: '12.5px',
                    }}
                  />

                  <button
                    type="submit"
                    style={{
                      padding: '7px 12px',
                      borderRadius: '8px',
                      border: 'none',
                      backgroundColor: '#0f172a',
                      color: '#ffffff',
                      fontWeight: 700,
                      fontSize: '12.5px',
                      cursor: 'pointer',
                    }}
                  >
                    Post Review
                  </button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {selectedItem.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '9px',
                        padding: '10px 12px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          marginBottom: '4px',
                        }}
                      >
                        <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#0f172a' }}>
                          {rev.author}{' '}
                          <span style={{ fontWeight: 600, color: '#64748b' }}>
                            • {rev.department}
                          </span>
                        </div>
                        <div style={{ fontSize: '12px', fontWeight: 800, color: '#d97706' }}>
                          {'★'.repeat(rev.rating)} ({rev.rating}.0)
                        </div>
                      </div>
                      <p style={{ margin: '0 0 4px 0', fontSize: '13px', color: '#334155' }}>
                        {rev.comment}
                      </p>
                      <div style={{ fontSize: '11px', color: '#94a3b8' }}>{rev.timestamp}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Responsive Cards Grid with Colored <Badge /> */}
        {!loading && !error && !selectedItem && (
          <>
            {filteredItems.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '30px',
                  border: '1px dashed #cbd5e1',
                  borderRadius: '12px',
                  backgroundColor: '#f8fafc',
                }}
              >
                <div style={{ fontSize: '28px', marginBottom: '6px' }}>🔎</div>
                <div style={{ fontWeight: 800, color: '#0f172a', marginBottom: '4px' }}>
                  No matching food or movie items
                </div>
                <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '14px' }}>
                  Adjust your search term, media type, category, or tag filter.
                </div>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  style={{
                    padding: '8px 15px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: '#2563eb',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '12.5px',
                    cursor: 'pointer',
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))',
                  gap: '14px',
                }}
              >
                {filteredItems.map((item) => {
                  const qtyInBag = bag[item.id]?.quantity ?? 0;
                  return (
                    <article
                      key={item.id}
                      onClick={() => openItemDetail(item.id)}
                      style={{
                        border: '1px solid #cbd5e1',
                        borderRadius: '13px',
                        overflow: 'hidden',
                        backgroundColor: '#ffffff',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            height: '6px',
                            background: `linear-gradient(90deg, ${item.accentStart}, ${item.accentEnd})`,
                          }}
                        />

                        <div style={{ padding: '14px 15px 6px 15px' }}>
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
                                fontSize: '11px',
                                fontWeight: 800,
                                color: item.kind === 'food' ? '#b45309' : '#4338ca',
                                backgroundColor: item.kind === 'food' ? '#fef3c7' : '#e0e7ff',
                                padding: '2px 8px',
                                borderRadius: '6px',
                              }}
                            >
                              {item.kind === 'food' ? '🍽️ FOOD' : '🎬 MOVIE'}
                            </span>

                            <Badge label={item.badgeText} tone={item.badgeTone} />
                          </div>

                          <h3
                            style={{
                              margin: '0 0 4px 0',
                              fontSize: '15.5px',
                              fontWeight: 800,
                              color: '#0f172a',
                            }}
                          >
                            {item.title}
                          </h3>

                          <div style={{ fontSize: '12.5px', color: '#64748b', marginBottom: '10px' }}>
                            {item.subtitle}
                          </div>

                          <div
                            style={{
                              fontSize: '12px',
                              color: '#334155',
                              display: 'flex',
                              justifyContent: 'space-between',
                              gap: '8px',
                              flexWrap: 'wrap',
                            }}
                          >
                            <span>{item.metaPrimary}</span>
                            <span>
                              <strong>★ {item.rating.toFixed(1)}</strong> ({item.reviewCount})
                            </span>
                          </div>
                        </div>
                      </div>

                      <div
                        style={{
                          padding: '10px 15px 14px 15px',
                          borderTop: '1px dashed #e2e8f0',
                          marginTop: '8px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <span style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a' }}>
                          ₹{item.priceOrPass}
                        </span>

                        <div
                          onClick={(e) => e.stopPropagation()}
                          style={{ display: 'flex', gap: '6px' }}
                        >
                          <button
                            type="button"
                            onClick={() => adjustBagQuantity(item, 1)}
                            disabled={item.badgeTone === 'soldout'}
                            style={{
                              padding: '5px 10px',
                              borderRadius: '7px',
                              border: '1px solid #cbd5e1',
                              backgroundColor:
                                item.badgeTone === 'soldout'
                                  ? '#f1f5f9'
                                  : qtyInBag > 0
                                    ? '#dcfce7'
                                    : '#ffffff',
                              color:
                                item.badgeTone === 'soldout'
                                  ? '#94a3b8'
                                  : qtyInBag > 0
                                    ? '#166534'
                                    : '#0f172a',
                              fontWeight: 700,
                              fontSize: '11.5px',
                              cursor:
                                item.badgeTone === 'soldout' ? 'not-allowed' : 'pointer',
                            }}
                          >
                            {item.badgeTone === 'soldout'
                              ? 'Sold Out'
                              : qtyInBag > 0
                                ? `+ Bag (${qtyInBag})`
                                : '+ Bag'}
                          </button>

                          <button
                            type="button"
                            onClick={() => openItemDetail(item.id)}
                            style={{
                              padding: '5px 11px',
                              borderRadius: '7px',
                              border: 'none',
                              backgroundColor: '#2563eb',
                              color: '#ffffff',
                              fontWeight: 700,
                              fontSize: '11.5px',
                              cursor: 'pointer',
                            }}
                          >
                            Details →
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Mod10_StudentWorkspace;