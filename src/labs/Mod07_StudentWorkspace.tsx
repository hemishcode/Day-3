import React, { useState, useMemo } from 'react';

export type BillingCycle = 'monthly' | 'semester' | 'annual';
export type PlanTierId = 'starter' | 'pro' | 'team';
export type FeatureCategory = 'all' | 'cloud' | 'ai' | 'labs' | 'support';
export type FaqTopic = 'all' | 'billing' | 'eligibility' | 'workspaces' | 'refunds';

export interface PlanTier {
  id: PlanTierId;
  name: string;
  badgeText: string;
  badgeClasses: string;
  tagline: string;
  monthlyPrice: number;
  semesterPrice: number;
  annualPrice: number;
  highlightBorder: string;
  cardBg: string;
  accentText: string;
  ctaLabel: string;
  storageQuota: string;
  computeHours: string;
  maxWorkspaces: number;
  prioritySupport: boolean;
  features: {
    id: string;
    title: string;
    description: string;
    category: FeatureCategory;
    included: boolean;
    metric?: string;
  }[];
}

export interface AddonItem {
  id: string;
  name: string;
  summary: string;
  priceMonthly: number;
  priceSemester: number;
  priceAnnual: number;
  category: FeatureCategory;
  badge: string;
}

export interface FeatureCatalogRow {
  id: string;
  name: string;
  category: Exclude<FeatureCategory, 'all'>;
  starter: boolean | string;
  pro: boolean | string;
  team: boolean | string;
  notes: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  topic: Exclude<FaqTopic, 'all'>;
}

export interface StudentPresetProfile {
  id: string;
  label: string;
  department: string;
  yearLabel: string;
  recommendedTier: PlanTierId;
  recommendedAddons: string[];
  note: string;
}

const PLAN_TIERS: PlanTier[] = [
  {
    id: 'starter',
    name: 'Starter Plan',
    badgeText: 'FREE CAMPUS',
    badgeClasses: 'rounded-full px-3 py-1 bg-slate-700 text-slate-200 text-xs font-bold',
    tagline: 'Essential sandboxes for coursework and daily lab practice.',
    monthlyPrice: 0,
    semesterPrice: 0,
    annualPrice: 0,
    highlightBorder: 'border-slate-700',
    cardBg: 'bg-slate-900 text-white',
    accentText: 'text-slate-300',
    ctaLabel: 'Select Starter Plan',
    storageQuota: '10 GB NVMe',
    computeHours: '40 hrs / mo',
    maxWorkspaces: 3,
    prioritySupport: false,
    features: [
      {
        id: 'st-f1',
        title: 'Browser Dev Sandboxes',
        description: 'Instant React, Vite, and TypeScript containers with hot reload.',
        category: 'labs',
        included: true,
        metric: '3 active',
      },
      {
        id: 'st-f2',
        title: 'Starter Cloud Storage',
        description: 'Persist lab snapshots, datasets, and build artifacts across sessions.',
        category: 'cloud',
        included: true,
        metric: '10 GB',
      },
      {
        id: 'st-f3',
        title: 'Community Lab Forums',
        description: 'Browse peer solutions and module walkthroughs with standard response times.',
        category: 'support',
        included: true,
        metric: 'Standard',
      },
    ],
  },
  {
    id: 'pro',
    name: 'Pro Plan',
    badgeText: 'MOST POPULAR',
    badgeClasses: 'rounded-full px-3 py-1 bg-blue-600 text-white text-xs font-bold',
    tagline: 'Full power for hackathons, capstone builds, and rapid prototyping.',
    monthlyPrice: 12,
    semesterPrice: 39,
    annualPrice: 89,
    highlightBorder: 'border-blue-500 ring-2 ring-blue-500/40',
    cardBg: 'bg-slate-900 text-white',
    accentText: 'text-blue-400',
    ctaLabel: 'Upgrade to Pro Plan',
    storageQuota: '100 GB NVMe',
    computeHours: '250 hrs / mo',
    maxWorkspaces: 15,
    prioritySupport: true,
    features: [
      {
        id: 'pro-f1',
        title: 'Unlimited Preview Deployments',
        description: 'Share live staging URLs for every branch, pull request, and demo pitch.',
        category: 'cloud',
        included: true,
        metric: 'Instant SSL',
      },
      {
        id: 'pro-f2',
        title: 'AI Code & Architecture Copilot',
        description: 'Context-aware refactoring, test generation, and step-by-step debugging.',
        category: 'ai',
        included: true,
        metric: '250 hrs / mo',
      },
      {
        id: 'pro-f3',
        title: 'Priority Mentor & Lab Support',
        description: 'Fast-track technical reviews during sprints, exams, and submissions.',
        category: 'support',
        included: true,
        metric: 'Priority SLA',
      },
    ],
  },
  {
    id: 'team',
    name: 'Squad / Hackathon Plan',
    badgeText: 'SQUAD EDITION',
    badgeClasses: 'rounded-full px-3 py-1 bg-indigo-600 text-white text-xs font-bold',
    tagline: 'Shared environments for 3–5 student builders collaborating in real time.',
    monthlyPrice: 29,
    semesterPrice: 95,
    annualPrice: 215,
    highlightBorder: 'border-indigo-500',
    cardBg: 'bg-slate-900 text-white',
    accentText: 'text-indigo-400',
    ctaLabel: 'Activate Squad Plan',
    storageQuota: '500 GB NVMe',
    computeHours: '800 hrs / mo',
    maxWorkspaces: 50,
    prioritySupport: true,
    features: [
      {
        id: 'tm-f1',
        title: 'Shared Squad Workspaces',
        description: 'Collaborate with teammates on shared API mocks, seeds, and previews.',
        category: 'labs',
        included: true,
        metric: 'Up to 5 seats',
      },
      {
        id: 'tm-f2',
        title: 'High-Throughput AI & Build Queue',
        description: 'Parallel test runners and accelerated model inference for sprint demos.',
        category: 'ai',
        included: true,
        metric: '800 hrs / mo',
      },
      {
        id: 'tm-f3',
        title: 'Dedicated Sprint Office Hours',
        description: 'Direct escalation channel for deployment blockers and architecture reviews.',
        category: 'support',
        included: true,
        metric: '24/7 Sprint',
      },
    ],
  },
];

const ADDON_ITEMS: AddonItem[] = [
  {
    id: 'addon-gpu',
    name: 'Edge & ML Compute Boost',
    summary: 'Extra high-memory runtime blocks for model evaluation and audio/vision pipelines.',
    priceMonthly: 6,
    priceSemester: 18,
    priceAnnual: 42,
    category: 'ai',
    badge: 'AI Boost',
  },
  {
    id: 'addon-storage',
    name: '+250 GB Artifact Vault',
    summary: 'Extended storage for datasets, container images, and automated backups.',
    priceMonthly: 4,
    priceSemester: 12,
    priceAnnual: 28,
    category: 'cloud',
    badge: 'Storage',
  },
  {
    id: 'addon-domains',
    name: 'Custom Demo Domains Pack',
    summary: 'Connect up to 5 custom subdomains with automatic TLS certificates.',
    priceMonthly: 3,
    priceSemester: 9,
    priceAnnual: 20,
    category: 'labs',
    badge: 'Domains',
  },
  {
    id: 'addon-review',
    name: '1-on-1 Code & Viva Review',
    summary: 'Two monthly walkthroughs covering code structure, security, and README docs.',
    priceMonthly: 8,
    priceSemester: 24,
    priceAnnual: 55,
    category: 'support',
    badge: 'Mentorship',
  },
];

const FEATURE_CATALOG: FeatureCatalogRow[] = [
  {
    id: 'fc-1',
    name: 'Tailwind v3/v4 Live Preview Canvas',
    category: 'labs',
    starter: 'Included',
    pro: 'Included',
    team: 'Included',
    notes: 'Real-time utility class rendering across desktop, tablet, and mobile viewports.',
  },
  {
    id: 'fc-2',
    name: 'Custom Preview Subdomains',
    category: 'cloud',
    starter: false,
    pro: '10 domains',
    team: '50 domains',
    notes: 'Instant shareable links for project demos and capstone evaluations.',
  },
  {
    id: 'fc-3',
    name: 'AI Code Explainer & Refactorer',
    category: 'ai',
    starter: '20 prompts/day',
    pro: 'Unlimited',
    team: 'Unlimited',
    notes: 'Inline explanations, TypeScript type tightening, and accessibility checks.',
  },
  {
    id: 'fc-4',
    name: 'Automated Unit & Integration Runners',
    category: 'labs',
    starter: 'Basic',
    pro: 'Fast Parallel',
    team: 'Squad Priority',
    notes: 'Run test suites automatically before submitting lab checkpoints.',
  },
  {
    id: 'fc-5',
    name: 'Snapshot Rollback & Version History',
    category: 'cloud',
    starter: '7 days',
    pro: '90 days',
    team: '365 days',
    notes: 'Restore any earlier workspace state if an experiment breaks.',
  },
  {
    id: 'fc-6',
    name: 'Priority Technical Support',
    category: 'support',
    starter: false,
    pro: true,
    team: true,
    notes: 'Faster triage on build issues, environment variables, and API errors.',
  },
];

const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'faq-1',
    question: 'Does the Student Pro Plan require a verified student email or ID?',
    answer:
      'Yes. Student pricing applies to active college and university learners. You can verify using your institutional email or student enrollment details during checkout.',
    topic: 'eligibility',
  },
  {
    id: 'faq-2',
    question: 'Can I switch between Monthly, Semester, and Annual billing later?',
    answer:
      'You can switch billing cycles at any time. Switching to Semester or Annual applies the discounted rate on your next billing cycle and locks in student savings.',
    topic: 'billing',
  },
  {
    id: 'faq-3',
    question: 'What happens to my workspaces if I pause or cancel?',
    answer:
      'Your files and code remain safe in your account. Workspaces above the Starter quota pause until you reactivate or export your repositories.',
    topic: 'refunds',
  },
  {
    id: 'faq-4',
    question: 'How many concurrent workspaces can I run on the Pro Plan?',
    answer:
      'The Pro Plan supports up to 15 active workspaces with generous compute hours so you can keep lab exercises, side projects, and hackathon prototypes ready.',
    topic: 'workspaces',
  },
  {
    id: 'faq-5',
    question: 'Is there a refund window if I pick the wrong plan?',
    answer:
      'Yes, new upgrades include a 14-day satisfaction window so you can test the workflow risk-free and adjust your tier if needed.',
    topic: 'refunds',
  },
];

const STUDENT_PRESETS: StudentPresetProfile[] = [
  {
    id: 'preset-ise',
    label: 'ISE / CS Lab Builder',
    department: 'Information Science & Engineering',
    yearLabel: '3rd Year',
    recommendedTier: 'pro',
    recommendedAddons: ['addon-domains'],
    note: 'Great balance of fast sandboxes, AI debugging help, and live project links.',
  },
  {
    id: 'preset-hackathon',
    label: '24-Hour Hackathon Squad',
    department: 'Interdisciplinary Team',
    yearLabel: 'All Years',
    recommendedTier: 'team',
    recommendedAddons: ['addon-gpu', 'addon-domains'],
    note: 'Built for rapid team collaboration, shared test environments, and demo hosting.',
  },
  {
    id: 'preset-freshman',
    label: 'First-Year Foundations',
    department: 'Foundational Computing',
    yearLabel: '1st Year',
    recommendedTier: 'starter',
    recommendedAddons: [],
    note: 'Start with zero cost while learning core HTML, CSS, TypeScript, and React.',
  },
];

function formatPriceLabel(amount: number, cycle: BillingCycle): string {
  if (amount === 0) return '$0';
  if (cycle === 'monthly') return `$${amount}/mo`;
  if (cycle === 'semester') return `$${amount}/sem`;
  return `$${amount}/yr`;
}

function getAddonPrice(addon: AddonItem, cycle: BillingCycle): number {
  if (cycle === 'monthly') return addon.priceMonthly;
  if (cycle === 'semester') return addon.priceSemester;
  return addon.priceAnnual;
}

function getTierPrice(tier: PlanTier, cycle: BillingCycle): number {
  if (cycle === 'monthly') return tier.monthlyPrice;
  if (cycle === 'semester') return tier.semesterPrice;
  return tier.annualPrice;
}

export const Mod07_StudentWorkspace: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('semester');
  const [selectedTierId, setSelectedTierId] = useState<PlanTierId>('pro');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['addon-domains']);
  const [featureCategory, setFeatureCategory] = useState<FeatureCategory>('all');
  const [faqTopic, setFaqTopic] = useState<FaqTopic>('all');
  const [expandedFaqId, setExpandedFaqId] = useState<string>('faq-1');
  const [studentEmail, setStudentEmail] = useState<string>('');
  const [promoCode, setPromoCode] = useState<string>('');
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [checkoutMessage, setCheckoutMessage] = useState<string>('');
  const [activePresetId, setActivePresetId] = useState<string>('preset-ise');

  const selectedTier = useMemo(
    () => PLAN_TIERS.find((t) => t.id === selectedTierId) ?? PLAN_TIERS[1],
    [selectedTierId]
  );

  const proTier = useMemo(
    () => PLAN_TIERS.find((t) => t.id === 'pro') ?? PLAN_TIERS[1],
    []
  );

  const handleToggleAddon = (addonId: string) => {
    setCheckoutMessage('');
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const handleApplyPreset = (preset: StudentPresetProfile) => {
    setActivePresetId(preset.id);
    setSelectedTierId(preset.recommendedTier);
    setSelectedAddons(preset.recommendedAddons);
    setCheckoutMessage('');
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoCode.trim().toUpperCase();
    if (!cleaned) {
      setAppliedPromo('');
      setCheckoutMessage('Enter a student code such as CAMPUS15 to preview a discount.');
      return;
    }
    setAppliedPromo(cleaned);
    setCheckoutMessage(`Promo code "${cleaned}" applied to your estimate.`);
  };

  const handleActivatePlan = (tierName: string) => {
    const recipient = studentEmail.trim() || 'your student account';
    setCheckoutMessage(
      `Ready to activate ${tierName} (${billingCycle}) for ${recipient} — Total: $${finalTotal}.`
    );
  };

  const basePrice = getTierPrice(selectedTier, billingCycle);
  const addonsTotal = ADDON_ITEMS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, item) => sum + getAddonPrice(item, billingCycle),
    0
  );
  const subtotal = basePrice + addonsTotal;
  const discountAmount =
    appliedPromo === 'CAMPUS15' || appliedPromo === 'STUDENT15'
      ? Math.round(subtotal * 0.15 * 100) / 100
      : appliedPromo
        ? Math.round(subtotal * 0.1 * 100) / 100
        : 0;
  const finalTotal = Math.max(0, Math.round((subtotal - discountAmount) * 100) / 100);

  const filteredCatalog = useMemo(() => {
    if (featureCategory === 'all') return FEATURE_CATALOG;
    return FEATURE_CATALOG.filter((row) => row.category === featureCategory);
  }, [featureCategory]);

  const filteredFaq = useMemo(() => {
    if (faqTopic === 'all') return FAQ_ENTRIES;
    return FAQ_ENTRIES.filter((entry) => entry.topic === faqTopic);
  }, [faqTopic]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Top Hero & Billing Switcher */}
        <header className="p-6 rounded-2xl bg-slate-900 text-white shadow-xl border border-slate-800">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-400 mb-1">
                Day 3 • Module 07 • Tailwind Utility Workspace
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Student Pro Plan &amp; Workspace Tiers
              </h1>
            </div>
            <span className="rounded-full px-3 py-1 bg-blue-600 text-xs font-bold text-white">
              STUDENT PRICING
            </span>
          </div>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mb-6">
            Compare student workspace plans, explore the 3-column Pro Plan feature grid, toggle
            billing cycles, and customize add-ons for coursework, labs, and hackathons.
          </p>

          {/* Billing Cycle Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
                Billing Cycle:
              </span>
              {(
                [
                  { id: 'monthly', label: 'Monthly', hint: 'Flexible' },
                  { id: 'semester', label: 'Per Semester', hint: 'Save ~25%' },
                  { id: 'annual', label: 'Annual Pass', hint: 'Best Value' },
                ] as const
              ).map((cycle) => {
                const active = billingCycle === cycle.id;
                return (
                  <button
                    key={cycle.id}
                    type="button"
                    onClick={() => {
                      setBillingCycle(cycle.id);
                      setCheckoutMessage('');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-2 ${active
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                      }`}
                  >
                    <span>{cycle.label}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${active ? 'bg-blue-800 text-blue-100' : 'bg-slate-900 text-slate-400'
                        }`}
                    >
                      {cycle.hint}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-slate-400">
              Selected Plan:{' '}
              <strong className="text-white">{selectedTier.name}</strong> • Estimated Total:{' '}
              <strong className="text-blue-400">${finalTotal}</strong>
            </div>
          </div>
        </header>

        {/* Quick Student Persona Presets */}
        <section aria-label="Student Presets" className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg font-bold text-white">Quick Student Track Presets</h2>
            <span className="text-xs text-slate-400">
              Click a preset to pre-fill a recommended tier and add-ons
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STUDENT_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`text-left p-5 rounded-2xl bg-slate-900 text-white shadow-lg border transition cursor-pointer ${isSelected
                      ? 'border-blue-500 ring-2 ring-blue-500/30'
                      : 'border-slate-800 hover:border-slate-600'
                    }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                      {preset.yearLabel}
                    </span>
                    <span className="rounded-full px-2.5 py-0.5 bg-slate-800 text-[11px] font-bold text-slate-200">
                      {preset.department}
                    </span>
                  </div>
                  <div className="text-base font-extrabold text-white mb-1">{preset.label}</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{preset.note}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Primary Student Pro Plan Card + 3-Column Feature Grid */}
        <section aria-labelledby="pro-plan-heading" className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 id="pro-plan-heading" className="text-xl font-extrabold text-white">
              Featured Student Pro Plan
            </h2>
            <span className="text-xs text-slate-400">
              Includes 3-column feature row &amp; full-width action button
            </span>
          </div>

          {/* Required Card Container */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-xl border border-slate-800">
            {/* Required Header Row */}
            <div className="flex items-center justify-between mb-4 gap-4 flex-wrap">
              <div>
                <h3 className="text-2xl font-extrabold text-white">Pro Plan</h3>
                <p className="text-sm text-slate-300 mt-1">{proTier.tagline}</p>
              </div>
              <span className="rounded-full px-3 py-1 bg-blue-600 text-xs font-bold text-white">
                PRO STUDENT
              </span>
            </div>

            {/* Price & Quota Summary Strip */}
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 mb-5 border-b border-slate-800">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-white">
                  {formatPriceLabel(getTierPrice(proTier, billingCycle), billingCycle)}
                </span>
                <span className="text-xs text-slate-400">
                  billed {billingCycle} • student verified
                </span>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200 font-semibold">
                  {proTier.storageQuota}
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200 font-semibold">
                  {proTier.computeHours}
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200 font-semibold">
                  Up to {proTier.maxWorkspaces} workspaces
                </span>
              </div>
            </div>

            {/* Required 3-Column Feature Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
              {proTier.features.map((feat) => (
                <div
                  key={feat.id}
                  className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h4 className="text-sm font-bold text-white">{feat.title}</h4>
                      {feat.metric && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-600/20 text-blue-300">
                          {feat.metric}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{feat.description}</p>
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">
                    Category: {feat.category}
                  </div>
                </div>
              ))}
            </div>

            {/* Required Full-Width Button with Hover State */}
            <button
              type="button"
              onClick={() => {
                setSelectedTierId('pro');
                handleActivatePlan('Pro Plan');
              }}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition cursor-pointer"
            >
              Start Pro Plan ({formatPriceLabel(getTierPrice(proTier, billingCycle), billingCycle)})
            </button>
          </div>
        </section>

        {/* All Plans Comparison Cards */}
        <section aria-labelledby="all-plans-heading" className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 id="all-plans-heading" className="text-xl font-extrabold text-white">
              All Student Workspace Plans
            </h2>
            <span className="text-xs text-slate-400">
              Select any plan to update your live workspace summary below
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PLAN_TIERS.map((tier) => {
              const isSelected = selectedTierId === tier.id;
              const priceVal = getTierPrice(tier, billingCycle);
              return (
                <div
                  key={tier.id}
                  className={`p-6 rounded-2xl bg-slate-900 text-white shadow-xl border flex flex-col justify-between ${isSelected ? 'border-blue-500 ring-2 ring-blue-500/30' : 'border-slate-800'
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <h3 className="text-lg font-extrabold text-white">{tier.name}</h3>
                      <span className={tier.badgeClasses}>{tier.badgeText}</span>
                    </div>

                    <div className="mb-3">
                      <span className="text-3xl font-extrabold text-white">
                        {formatPriceLabel(priceVal, billingCycle)}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed mb-4">{tier.tagline}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
                      {tier.features.map((f) => (
                        <div
                          key={f.id}
                          className="p-3 rounded-xl bg-slate-800/70 border border-slate-700/60"
                        >
                          <div className="text-xs font-bold text-white mb-1">{f.title}</div>
                          <div className="text-[11px] text-slate-300 leading-snug">
                            {f.description}
                          </div>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-800 pt-4 mb-6">
                      <li className="flex items-center justify-between">
                        <span className="text-slate-400">Workspace Limit</span>
                        <span className="font-semibold text-white">{tier.maxWorkspaces} projects</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span className="text-slate-400">NVMe Storage</span>
                        <span className="font-semibold text-white">{tier.storageQuota}</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span className="text-slate-400">Compute Quota</span>
                        <span className="font-semibold text-white">{tier.computeHours}</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTierId(tier.id);
                      setCheckoutMessage('');
                    }}
                    className={`w-full py-3 rounded-xl font-bold transition cursor-pointer ${isSelected
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
                      }`}
                  >
                    {isSelected ? `Selected: ${tier.name}` : tier.ctaLabel}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Optional Add-Ons Builder */}
        <section aria-labelledby="addons-heading" className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h2 id="addons-heading" className="text-xl font-extrabold text-white">
                Optional Power Add-Ons
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Stack extra compute, storage, custom domains, or mentorship sessions
              </p>
            </div>
            <span className="text-xs font-bold text-blue-400">
              {selectedAddons.length} add-on{selectedAddons.length === 1 ? '' : 's'} active (+$
              {addonsTotal})
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ADDON_ITEMS.map((addon) => {
              const checked = selectedAddons.includes(addon.id);
              const price = getAddonPrice(addon, billingCycle);
              return (
                <div
                  key={addon.id}
                  className={`p-5 rounded-2xl bg-slate-900 text-white shadow-lg border flex flex-col justify-between gap-4 ${checked ? 'border-blue-500' : 'border-slate-800'
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2 gap-2">
                      <span className="text-base font-bold text-white">{addon.name}</span>
                      <span className="rounded-full px-3 py-1 bg-blue-600/20 text-blue-300 text-xs font-bold">
                        {formatPriceLabel(price, billingCycle)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{addon.summary}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {addon.badge} • {addon.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleAddon(addon.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${checked
                          ? 'bg-blue-600 hover:bg-blue-700 text-white'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                        }`}
                    >
                      {checked ? 'Added ✓' : '+ Add to Plan'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Filterable Feature Matrix */}
        <section aria-labelledby="matrix-heading" className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 id="matrix-heading" className="text-xl font-extrabold text-white">
              Feature Breakdown Matrix
            </h2>

            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'labs', label: 'Labs' },
                  { id: 'cloud', label: 'Cloud' },
                  { id: 'ai', label: 'AI Tools' },
                  { id: 'support', label: 'Support' },
                ] as const
              ).map((cat) => {
                const active = featureCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFeatureCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${active
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                      }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-4 font-bold">Capability</th>
                  <th className="py-3.5 px-4 font-bold">Starter</th>
                  <th className="py-3.5 px-4 font-bold text-blue-400">Pro Plan</th>
                  <th className="py-3.5 px-4 font-bold">Squad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredCatalog.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white">{row.name}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{row.notes}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-semibold text-slate-300">
                      {row.starter === false ? '—' : row.starter === true ? 'Included' : row.starter}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-bold text-blue-300">
                      {row.pro === false ? '—' : row.pro === true ? 'Included' : row.pro}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-semibold text-slate-200">
                      {row.team === false ? '—' : row.team === true ? 'Included' : row.team}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Interactive Summary & Student Checkout Preview */}
        <section
          aria-labelledby="checkout-heading"
          className="p-6 rounded-2xl bg-slate-900 text-white shadow-xl border border-slate-800 space-y-6"
        >
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-800 pb-4">
            <div>
              <h2 id="checkout-heading" className="text-xl font-extrabold text-white">
                Student Plan Summary &amp; Activation
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Review your selected tier, add-ons, and optional student promo code
              </p>
            </div>
            <span className="rounded-full px-3 py-1 bg-blue-600 text-xs font-bold text-white">
              {billingCycle.toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="student-email-input"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Student or Campus Email
                  </label>
                  <input
                    id="student-email-input"
                    type="email"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="student@college.edu"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <form onSubmit={handleApplyPromo} className="flex flex-col">
                  <label
                    htmlFor="promo-code-input"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Student Promo Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="promo-code-input"
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Try CAMPUS15"
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                </form>
              </div>

              {checkoutMessage && (
                <div className="p-3.5 rounded-xl bg-blue-950/60 border border-blue-700/60 text-xs sm:text-sm text-blue-200 font-medium">
                  {checkoutMessage}
                </div>
              )}
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Base ({selectedTier.name})</span>
                  <span className="font-bold text-white">${basePrice}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Add-Ons ({selectedAddons.length})</span>
                  <span className="font-bold text-white">${addonsTotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Promo Discount ({appliedPromo})</span>
                    <span className="font-bold">-${discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-slate-800">
                  <span>Total Due</span>
                  <span className="text-blue-400">${finalTotal}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleActivatePlan(selectedTier.name)}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition cursor-pointer"
              >
                Confirm {selectedTier.name}
              </button>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section aria-labelledby="faq-heading" className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 id="faq-heading" className="text-xl font-extrabold text-white">
              Student Plan FAQ
            </h2>

            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { id: 'all', label: 'All Topics' },
                  { id: 'eligibility', label: 'Eligibility' },
                  { id: 'billing', label: 'Billing' },
                  { id: 'workspaces', label: 'Workspaces' },
                  { id: 'refunds', label: 'Refunds' },
                ] as const
              ).map((t) => {
                const active = faqTopic === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setFaqTopic(t.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${active
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                      }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            {filteredFaq.map((item) => {
              const isOpen = expandedFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaqId(isOpen ? '' : item.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-800/50 transition cursor-pointer"
                  >
                    <span className="text-sm font-bold text-white">{item.question}</span>
                    <span className="text-xs font-bold text-blue-400 shrink-0">
                      {isOpen ? 'Hide' : 'Show'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Mod07_StudentWorkspace;