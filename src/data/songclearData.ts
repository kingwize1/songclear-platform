export interface AgencyItem {
  id: string;
  name: string;
  category: 'PRO & Mechanical' | 'Digital & ACR' | 'Charts, Radio & Sync' | 'B2B Retail & Worship';
  royaltyType: string;
  unregisteredLoss: string;
  description: string;
}

export interface ImtRequirement {
  reqNo: string;
  field: string;
  detail: string;
  weight: number;
  coverage: string;
  purpose: string;
}

export interface ImtBlockMeta {
  blockNumber: number;
  title: string;
  weightLabel: string;
  items: { id: string; label: string; hint?: string }[];
}

export interface PricingTier {
  id: string;
  track: 'artist' | 'sublabel';
  name: string;
  subtitle: string;
  pricePrimary: string;
  priceSecondary?: string;
  billingNote: string;
  splitLabel: string;
  artistPercent: number;
  labelPercent: number;
  buyoutNote?: string;
  badge?: string;
  highlight?: boolean;
  ctaLabel: string;
  funnelTarget: 'artist' | 'label';
  features: string[];
}

export const SEVENTEEN_AGENCIES: AgencyItem[] = [
  {
    id: 'ch-01',
    name: 'Performance Rights Portal 01',
    category: 'PRO & Mechanical',
    royaltyType: 'Public Performance (Writer & Publisher)',
    unregisteredLoss: '100% of terrestrial, TV, venue & DSP performance splits',
    description: 'Collects writer and publisher public performance royalties across broadcast, streaming, and live venues. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-02',
    name: 'Performance Rights Portal 02',
    category: 'PRO & Mechanical',
    royaltyType: 'Public Performance (Writer & Publisher)',
    unregisteredLoss: 'Unmatched broadcast & live performance pools',
    description: 'Global public performance licensing and royalty distribution keyed to verified IPI/CAE identifiers. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-03',
    name: 'Performance Rights Portal 03',
    category: 'PRO & Mechanical',
    royaltyType: 'Boutique Performance Rights Collective',
    unregisteredLoss: 'Missed co-writer & broadcast cue-sheet splits',
    description: 'Cross-collective cue sheet and performance tracking ensuring zero split leakage across multi-writer catalogs. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-04',
    name: 'Statutory Mechanical Collective',
    category: 'PRO & Mechanical',
    royaltyType: 'U.S. Interactive Streaming Mechanicals',
    unregisteredLoss: '$424M+ historical black-box unmatched mechanical pool',
    description: 'Blanket streaming mechanical licensing across major DSPs — requires exact ISRC-to-ISWC linkage. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-05',
    name: 'Digital Radio & SRCO Collective',
    category: 'Digital & ACR',
    royaltyType: 'Non-Interactive Digital Performance (Master)',
    unregisteredLoss: '45% artist + 50% SRCO + 5% non-featured digital radio royalties',
    description: 'Collects satellite, internet radio, and webcaster master royalties plus Producer Letter of Direction (LOD) points. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-06',
    name: 'Global ACR Fingerprint Registry',
    category: 'Digital & ACR',
    royaltyType: 'ACR Reference Fingerprinting & Compliance',
    unregisteredLoss: 'Lost UGC monetization across live streams, short-form & apps',
    description: 'Industry-standard automated content recognition (ACR) reference registry requiring 24-bit WAV masters and SRCO ownership. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-07',
    name: 'Video UGC Monetization Portal',
    category: 'Digital & ACR',
    royaltyType: 'UGC Ad-Share & Video Monetization',
    unregisteredLoss: '30–60% of fan uploads, lyric videos & stream replays unmonetized',
    description: 'Monetizes every user-generated video upload and short-form clip containing your master, plus partner allowlisting where enabled. Unlocked inside active membership.',
  },
  {
    id: 'ch-08',
    name: 'Social Audio Rights Portal',
    category: 'Digital & ACR',
    royaltyType: 'Social Video, Reels & Livestream Monetization',
    unregisteredLoss: 'Zero payouts on viral social clips, stories & livestream audio',
    description: 'Protects and monetizes master recordings across global social video and livestream ecosystems. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-09',
    name: 'Terrestrial Radio Spin Network',
    category: 'Charts, Radio & Sync',
    royaltyType: 'Radio Spin Detection & Airplay Verification',
    unregisteredLoss: 'Unverified terrestrial airplay & lost station promotion proof',
    description: 'Monitors 1,800+ broadcast radio stations across North America using exact ISRC and radio-edit metadata. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-10',
    name: 'National Chart & Sales Telemetry',
    category: 'Charts, Radio & Sync',
    royaltyType: 'Chart Eligibility & Airplay Audit Reporting',
    unregisteredLoss: 'Ineligible for national charts & missing market-share audits',
    description: 'Powers national chart tracking and verified sales/streaming/radio audit reporting via ISRC, UPC, and release dates. Unlocked inside active membership.',
  },
  {
    id: 'ch-11',
    name: 'Global Broadcast Metadata Hub',
    category: 'Charts, Radio & Sync',
    royaltyType: 'Automotive, Cable & Broadcast Identification',
    unregisteredLoss: 'Broken credits in vehicles, smart TVs, cable & global DSPs',
    description: 'Canonical metadata backbone for automotive dashboards, smart speakers, and broadcast identification systems. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-12',
    name: 'TV & Film Sync Discovery Portal',
    category: 'Charts, Radio & Sync',
    royaltyType: 'Music Supervisor & Sync Placement Discovery',
    unregisteredLoss: 'Invisible to sync supervisors searching mood/BPM/key tags',
    description: 'Connects cleared one-stop masters and instrumentals with TV/film sync buyers and licensing databases. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-13',
    name: 'Enterprise Retail Audio Network A',
    category: 'B2B Retail & Worship',
    royaltyType: 'In-Store Commercial Retail & Mall Royalties',
    unregisteredLoss: 'Zero commercial background-music payouts across 500k+ retail venues',
    description: 'Supplies licensed background music to national retail chains, hotels, and restaurants requiring clean/instrumental WAVs. Unlocked inside active membership.',
  },
  {
    id: 'ch-14',
    name: 'Commercial Business Streaming Network',
    category: 'B2B Retail & Worship',
    royaltyType: 'B2B Commercial Streaming Royalties',
    unregisteredLoss: 'Missed B2B commercial streaming rates (higher than consumer DSPs)',
    description: 'Global B2B commercial streaming network requiring worldwide territory clearance and rich genre/mood tagging. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-15',
    name: 'Hospitality & Venue Audio Network B',
    category: 'B2B Retail & Worship',
    royaltyType: 'Hospitality, Fitness & Venue Audio Royalties',
    unregisteredLoss: 'Uncollected venue playouts across gyms, airports & hospitality',
    description: 'Commercial media network routing licensed clean masters to national hospitality, fitness, and retail brands. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-16',
    name: 'Global Church Licensing Portal A',
    category: 'B2B Retail & Worship',
    royaltyType: 'Church Streaming, Projection & Rehearsal Royalties',
    unregisteredLoss: '134,100+ N.A. churches streaming & projecting songs unreported',
    description: 'Automates sanctuary streaming, lyric projection, and songwriter royalty disbursement across North American churches. Exact agency unlocked inside active membership.',
  },
  {
    id: 'ch-17',
    name: 'Sacred & Liturgical Licensing Portal B',
    category: 'B2B Retail & Worship',
    royaltyType: 'Liturgical, Sacred & Choral Licensing',
    unregisteredLoss: 'Uncollected sacred, gospel & congregational print/stream revenue',
    description: 'Global liturgical and worship licensing network requiring timed lyrics, lead sheets, chord charts, and scripture metadata. Unlocked inside active membership.',
  },
];

export const MARQUEE_CHANNELS = [
  'PERFORMANCE RIGHTS COLLECTIVES',
  'STREAMING MECHANICAL POOLS',
  'DIGITAL RADIO & SRCO ROYALTIES',
  '24-BIT ACR AUDIO FINGERPRINTING',
  'GLOBAL UGC VIDEO MONETIZATION',
  'SOCIAL REELS & STREAM RIGHTS',
  'TERRESTRIAL RADIO SPIN TRACKING',
  'NATIONAL CHART TELEMETRY',
  'AUTOMOTIVE & BROADCAST METADATA',
  'TV & FILM SYNC DISCOVERY',
  'COMMERCIAL RETAIL MALL AUDIO',
  'B2B HOSPITALITY NETWORKS',
  'CHURCH & SANCTUARY LICENSING',
  'LITURGICAL & PRINT ROYALTIES',
  '17 PROPRIETARY MEMBER PORTALS',
];

export const FOUR_AGENCY_TRACKS = [
  {
    code: '01 / PROS & MECHANICALS',
    title: 'PERFORMANCE & MECHANICALS',
    description: 'Locks in writer, publisher, and streaming mechanical shares across every global territory without black-box holds. Exact agency list unlocked inside membership.',
    tags: ['4 Proprietary Portals', 'Writer & Publisher Splits', 'Streaming Mechanicals', 'Members Only'],
    weight: '10/10 GATEKEEPER',
    accent: 'mint' as const,
    bars: 4,
  },
  {
    code: '02 / DIGITAL & ACR',
    title: 'FINGERPRINTING & UGC RIGHTS',
    description: 'Monetizes every non-interactive digital radio spin, fan video upload, social clip, and UGC stream via 24-bit WAV reference audio. Exact portals member-exclusive.',
    tags: ['4 Proprietary Portals', 'Digital Radio SRCO', '24-Bit ACR Audio ID', 'Members Only'],
    weight: '10/10 GATEKEEPER',
    accent: 'crimson' as const,
    bars: 4,
  },
  {
    code: '03 / CHARTS & SYNC',
    title: 'RADIO, CHARTS & SYNC DISCOVERY',
    description: 'Ensures national chart eligibility, terrestrial radio spin verification, automotive metadata, and TV/film sync clearance. Full routing unlocked in membership.',
    tags: ['4 Proprietary Portals', 'Chart Eligibility', 'Radio Spin Audits', 'Members Only'],
    weight: '9/10 COVERAGE',
    accent: 'mint' as const,
    bars: 3,
  },
  {
    code: '04 / B2B & WORSHIP',
    title: 'RETAIL VENUES & GLOBAL CHURCH',
    description: 'Captures commercial in-store background music across malls/hospitality plus automated sanctuary streaming & print reporting. Member-locked directory.',
    tags: ['5 Proprietary Portals', 'Commercial Retail', 'Church & Sanctuary', 'Members Only'],
    weight: '8/10 EXPANSION',
    accent: 'cobalt' as const,
    bars: 3,
  },
];

export const IMT_REQUIREMENTS: ImtRequirement[] = [
  {
    reqNo: '01',
    field: 'Primary Legal & Performing Artist Name(s)',
    detail: 'Exact Legal Name + Stage Alias; e.g., George Wheeler Jr. / Coach G Wheeler',
    weight: 10,
    coverage: 'All 17 of 17 Member Agencies (Universal Gatekeeper)',
    purpose: 'Anchors identity across PROs, digital radio collectives, DSPs, ACR engines, and B2B retail networks; prevents spelling fragmentation and misrouted royalties.',
  },
  {
    reqNo: '02',
    field: 'Songwriter(s) Legal Name(s), IPI/CAE Number & Ownership Split %',
    detail: 'Must total exactly 100% (10,000 basis points)',
    weight: 10,
    coverage: 'All 17 of 17 Member Agencies (Universal Gatekeeper)',
    purpose: 'Establishes authorship and composition share across performance collectives, streaming mechanical agencies, worship networks, and sync cue sheets.',
  },
  {
    reqNo: '03',
    field: 'Music Publisher Name(s), Publisher IPI/CAE & Publishing Split %',
    detail: 'e.g., CoachG&Co / VFOX Island Trust Digital Media Group',
    weight: 10,
    coverage: 'All 17 of 17 Member Agencies (Universal Gatekeeper)',
    purpose: 'Required to release the publisher share of performance, mechanical, sync, and worship licensing royalties without triggering unmatched "black box" holds.',
  },
  {
    reqNo: '04',
    field: 'Independent Record Label Name & Master Rights Owner (SRCO)',
    detail: 'e.g., CoachG&Co Digital Media Group (DMG) Radio Record Pool / VFOX Island Trust',
    weight: 10,
    coverage: 'All 17 of 17 Member Agencies (Universal Gatekeeper)',
    purpose: 'Verifies control of the Sound Recording (Master) copyright for digital radio, ACR fingerprinting, UGC video monetization, social rights, and B2B retail audio.',
  },
  {
    reqNo: '05',
    field: 'Track Title, Version / Mix Tag & Explicit/Clean Status',
    detail: 'Original, Radio Edit, Instrumental, Underscore, Acapella',
    weight: 10,
    coverage: 'All 17 of 17 Member Agencies (Universal Gatekeeper)',
    purpose: 'Prevents title collisions on streaming/ACR platforms and identifies clean/instrumental versions required by retail malls, TV, and churches.',
  },
  {
    reqNo: '06',
    field: 'ISRC (Sound Recording) & ISWC (Composition) Codes + UPC',
    detail: '12-Char Master ISRC · 11-Char Composition ISWC · Release UPC/EAN',
    weight: 10,
    coverage: 'All 17 of 17 Member Agencies (Universal Gatekeeper)',
    purpose: 'Global primary keys linking every stream, terrestrial radio spin, ACR fingerprint match, and streaming mechanical payout.',
  },
  {
    reqNo: '07',
    field: 'U.S. Library of Congress Copyright Registration # & Effective Date',
    detail: 'Form SR / PA + MP3/WAV Deposit Copy + Confirmation',
    weight: 10,
    coverage: 'All 17 of 17 Member Agencies (Universal Gatekeeper)',
    purpose: 'Provides court-admissible statutory proof of ownership (i-Made-This provenance) and indemnifies distributors, sync libraries, and ACR platforms.',
  },
  {
    reqNo: '08',
    field: 'Official Mailing Address, Tax Entity Type, EIN/SSN (W-9/W-8BEN), Phone & Email',
    detail: 'Encrypted Tax Vault Compliance Block',
    weight: 10,
    coverage: 'All 17 of 17 Member Agencies (Universal Gatekeeper)',
    purpose: 'Mandatory IRS/KYC compliance and payment onboarding across all 17 member portals before royalties or licensing fees can be disbursed.',
  },
  {
    reqNo: '09',
    field: 'Producer(s) & Arranger(s) Legal Name(s) & Credit Roles',
    detail: 'Letter of Direction (LOD) & Rich Metadata',
    weight: 9,
    coverage: '15 of 17 Member Agencies (PROs, Digital Radio, Broadcast, Sync, B2B, Church)',
    purpose: 'Required for digital radio Letter of Direction (LOD) producer points, classical/worship arrangement shares, and rich broadcast metadata.',
  },
  {
    reqNo: '10',
    field: 'Master Audio Files (24-bit/44.1kHz+ WAV) + Stems & Timed Lyrics Sheet',
    detail: 'Main WAV + Instrumental + Underscore + .TXT/.DOCX Lyrics + 3000×3000 Cover',
    weight: 9,
    coverage: '15 of 17 Member Agencies (ACR, UGC Video, Social Rights, Broadcast, B2B, Church)',
    purpose: 'Reference WAVs are required for ACR, video UGC, and social rights audio fingerprinting; lyric sheets are required for sanctuary and liturgical licensing.',
  },
  {
    reqNo: '11',
    field: 'PRO Affiliation(s) & Mechanical Administration Details',
    detail: 'Performance Collective & Mechanical Admin Routing (Unlocked in Membership)',
    weight: 9,
    coverage: '14 of 17 Member Agencies (PROs, Mechanicals, Radio, Charts, Sync, B2B, Church)',
    purpose: 'Ensures B2B retail providers and broadcasters verify public performance clearance and route mechanical/performance splits accurately.',
  },
  {
    reqNo: '12',
    field: 'Genre, Sub-Genre, Mood, BPM, Key & Instrumentation Tags',
    detail: 'Commercial Sync & Retail Discovery Taxonomy',
    weight: 8,
    coverage: '12 of 17 Member Agencies (B2B Retail, Sync Discovery, Broadcast, Charts, Church)',
    purpose: 'Essential for B2B shopping mall curation, TV/film sync supervisor searches, and liturgical/inspirational categorization.',
  },
  {
    reqNo: '13',
    field: 'Signed Split Sheets, Work-for-Hire Agreements & Sample/AI Clearance Attestation',
    detail: 'i-Made-This (IMT) Provenance Log',
    weight: 8,
    coverage: '12 of 17 Member Agencies (UGC Video, Social, ACR, B2B Retail, Sync, PROs)',
    purpose: 'Proves zero unauthorized third-party samples or unlicensed AI-scraped audio; protects against automated copyright strikes and commercial sync indemnity claims.',
  },
  {
    reqNo: '14',
    field: 'Release Date, Recording Year, Territory Rights (Worldwide) & Label Code / IPI',
    detail: 'Chart Eligibility & Global Territory Window',
    weight: 7,
    coverage: '11 of 17 Member Agencies (Charts, Radio, Broadcast, Digital Radio, Mechanicals, B2B)',
    purpose: 'Required for national chart eligibility windows, statutory territory clearance, and international neighboring rights matching.',
  },
  {
    reqNo: '15',
    field: 'Liturgical / Scriptural Reference & Congregational Sheet Music',
    detail: 'Lead Sheet / Chord Chart PDF',
    weight: 4,
    coverage: '2 of 17 Member Agencies (Church & Liturgical Licensing Portals)',
    purpose: 'Required specifically for gospel, sacred, worship, or inspirational tracks registered for church projection, rehearsal, and congregation licensing.',
  },
];

export const TEN_IMT_BLOCKS: ImtBlockMeta[] = [
  {
    blockNumber: 1,
    title: 'Target Registration Suite & Baseline Fees',
    weightLabel: 'PRE-POPULATED FOR MEMBERS',
    items: [
      { id: '1.1', label: 'Target Registration Organizations (17-Agency Member-Only Suite)' },
      { id: '1.2', label: 'Baseline Registration Fee Schedule ($0–$250 core setup; $0 upfront B2B/sync/worship)' },
    ],
  },
  {
    blockNumber: 2,
    title: 'Performing Artist, Songwriter, Producer & Arranger Credits',
    weightLabel: 'WEIGHT: 10/10 & 9/10',
    items: [
      { id: '2.1', label: 'Performing Artist Legal Name(s) & Exact Stage Alias(es)' },
      { id: '2.2', label: 'Featured Artist(s) / Guest Vocalist(s) Legal & Stage Names' },
      { id: '2.3', label: 'Songwriter(s) Full Legal Name(s) (First, Middle, Last)' },
      { id: '2.4', label: 'Producer(s) & Arranger(s) Legal Name(s) & Credit Roles' },
    ],
  },
  {
    blockNumber: 3,
    title: 'Publishing, PRO & Mechanical Administration Credentials',
    weightLabel: 'WEIGHT: 10/10 & 9/10',
    items: [
      { id: '3.1', label: 'Songwriter PRO Affiliation & IPI/CAE Number (9–11 Digit IPI)' },
      { id: '3.2', label: 'Music Publisher Entity Name(s) & Publisher IPI/CAE' },
      { id: '3.3', label: 'Mechanical / Print Administration Routing (Member Managed)' },
      { id: '3.4', label: 'Exact Composition Split % (Writer + Publisher = 100%)' },
    ],
  },
  {
    blockNumber: 4,
    title: 'Independent Record Label & Master Ownership',
    weightLabel: 'WEIGHT: 10/10',
    items: [
      { id: '4.1', label: 'Independent Record Label Name (VFOX / Coach G Ai Radio Record Pool)' },
      { id: '4.2', label: 'Sound Recording Copyright Owner (SRCO) Legal Entity' },
      { id: '4.3', label: 'Master Royalty Split % (Label vs. Featured Artist vs. Producer Points)' },
    ],
  },
  {
    blockNumber: 5,
    title: 'Legal Entity, Tax & Banking Contact Block',
    weightLabel: 'WEIGHT: 10/10',
    items: [
      { id: '5.1', label: 'Legal Business / Individual Payee Name (IRS W-9 / W-8BEN)' },
      { id: '5.2', label: 'Official Mailing Address (Street, City, State, ZIP, Country)' },
      { id: '5.3', label: 'Primary Business Phone & Direct Compliance Email' },
      { id: '5.4', label: 'Tax ID / EIN / SSN Vault Verification Status (ACH/Wire/Stripe)' },
    ],
  },
  {
    blockNumber: 6,
    title: 'Track Identification & Global Registry Codes',
    weightLabel: 'WEIGHT: 10/10',
    items: [
      { id: '6.1', label: 'Official Track Title & Mix/Version Tag' },
      { id: '6.2', label: 'ISRC Code (12-Char Master) & UPC/EAN Release Barcode' },
      { id: '6.3', label: 'ISWC Code (11-Char Composition — if assigned)' },
      { id: '6.4', label: 'Official Release Date, Recording Year & Track Duration (MM:SS)' },
    ],
  },
  {
    blockNumber: 7,
    title: 'U.S. Library of Congress & i-Made-This (IMT) Court Compliance Proof',
    weightLabel: 'WEIGHT: 10/10',
    items: [
      { id: '7.1', label: 'USCO Copyright Registration Number (Form SR and/or Form PA)' },
      { id: '7.2', label: 'USCO Effective Date of Registration & Deposit Receipt ID' },
      { id: '7.3', label: 'i-Made-This (IMT) Provenance & Originality Attestation + DAW Archive ID' },
    ],
  },
  {
    blockNumber: 8,
    title: 'Commercial Sync, Retail Mall & Broadcast Metadata',
    weightLabel: 'WEIGHT: 8/10 & 7/10',
    items: [
      { id: '8.1', label: 'Primary Genre & Secondary Sub-Genre' },
      { id: '8.2', label: 'Mood / Energy Tags, Tempo (BPM), Musical Key & Explicit Flag' },
      { id: '8.3', label: 'Territory Rights & Clearance Scope (Worldwide / Non-Exclusive)' },
    ],
  },
  {
    blockNumber: 9,
    title: 'Special Notes, Collaborations & Co-Writer Splits',
    weightLabel: 'WEIGHT: 8/10',
    items: [
      { id: '9.1', label: 'Co-Writer / Collaborator Contact Roster (Legal Name, Email, PRO, IPI, Split %)' },
      { id: '9.2', label: 'Special Notes: Sample Clearances, Work-for-Hire, or Producer LOD Terms' },
    ],
  },
  {
    blockNumber: 10,
    title: 'Digital Deliverables & Church / Worship Addendum',
    weightLabel: 'WEIGHT: 9/10 & 4/10',
    items: [
      { id: '10.1', label: 'Master Audio Files (24-bit/44.1kHz+ Stereo WAV + Instrumental + Underscore)' },
      { id: '10.2', label: 'Time-Coded Lyric Sheet (.TXT/.DOCX) & Cover Art (3000×3000 px JPG/PNG)' },
      { id: '10.3', label: 'Worship / Church Addendum (Sanctuary Licensing Lead Sheet & Scripture Notes)' },
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'artist-basic',
    track: 'artist',
    name: 'ARTIST BASIC',
    subtitle: 'Independent Artists, Producers & Songwriters',
    pricePrimary: '$9.95',
    priceSecondary: 'or $99/yr (Save 17%)',
    billingNote: '/mo · 1-Yr VFOX Label Agreement',
    splitLabel: '60% ARTIST / 40% VFOX LABEL',
    artistPercent: 60,
    labelPercent: 40,
    buyoutNote: 'Optional Buyout after 1 year for the price of 3 years of subscription ($297 annual basis).',
    ctaLabel: 'Start Basic 60/40 Funnel',
    funnelTarget: 'artist',
    features: [
      'Sign directly under VFOX Island Trust Digital Media Group',
      'Free global DSP distribution on all uploaded music & projects',
      'Full 10-Block IMT intake & proprietary 17-Agency blanket rights setup',
      'Active lost royalty & black-box revenue recovery across all 17 member portals',
      'Basis-point split ledger (10,000 bps) + Stripe Connect payouts',
      'Optional buyout after 1 year (3× annual subscription)',
    ],
  },
  {
    id: 'artist-pro',
    track: 'artist',
    name: 'PRO ARTIST / INDIE',
    subtitle: 'High-Volume Artists, Producers & Emerging Labels',
    pricePrimary: '$49',
    priceSecondary: 'Highest Monthly Royalty Retention',
    billingNote: '/mo · 1-Yr VFOX Label Agreement',
    splitLabel: '80% YOU / 20% VFOX LABEL',
    artistPercent: 80,
    labelPercent: 20,
    buyoutNote: 'Optional Buyout after 1 year for the price of 3 years of subscription ($1,764).',
    badge: 'MOST CHOSEN',
    highlight: true,
    ctaLabel: 'Start Pro 80/20 Funnel',
    funnelTarget: 'artist',
    features: [
      'Everything in Artist Basic + elevated 80/20 royalty split',
      'Free distribution & priority 17-agency blanket orchestration',
      'Retroactive streaming mechanical, digital radio LOD & sanctuary recovery',
      'Live worship software & ACR fingerprinting compliance sync ready',
      'Priority USCO Form SR/PA & IMT provenance audit queue',
      'Optional buyout after 1 year (3× subscription rate)',
    ],
  },
  {
    id: 'sublabel-90',
    track: 'sublabel',
    name: 'SUB-LABEL 90/10',
    subtitle: 'Annual Sub-Label Operating License',
    pricePrimary: '$2,500',
    priceSecondary: 'Annual Option Only',
    billingNote: '/year · Sub-Label Infrastructure',
    splitLabel: '90% LABEL / 10% VFOX',
    artistPercent: 90,
    labelPercent: 10,
    ctaLabel: 'Apply for 90/10 Sub-Label',
    funnelTarget: 'label',
    features: [
      'Operate as an official Sub-Label under VFOX Island Trust',
      'Keep 90% of all royalties across your entire roster & catalog',
      'Full access to Song Clear proprietary 17-agency workflows & IMT intake',
      'Automated 10-block roster compliance & basis-point audit trails',
      'Multi-artist claim routing across all 17 proprietary global portals',
    ],
  },
  {
    id: 'sublabel-95',
    track: 'sublabel',
    name: 'SUB-LABEL 95/5',
    subtitle: 'Annual Premier Sub-Label License',
    pricePrimary: '$4,000',
    priceSecondary: 'Annual Option Only',
    billingNote: '/year · White-Label Roster Engine',
    splitLabel: '95% LABEL / 5% VFOX',
    artistPercent: 95,
    labelPercent: 5,
    ctaLabel: 'Apply for 95/5 Sub-Label',
    funnelTarget: 'label',
    features: [
      'Keep 95% of all royalties across every release & sub-artist',
      'White-label 10-block IMT intake funnel embedded for your roster',
      'Priority Digital Radio LOD, ACR Fingerprinting & B2B Retail onboarding',
      'Publisher-enabled UGC allowlisting workflows & webhooks',
      'Dedicated CoachG&Co compliance & royalty recovery specialist',
    ],
  },
  {
    id: 'sublabel-100',
    track: 'sublabel',
    name: 'WHITE-LABEL SOVEREIGN',
    subtitle: 'Full Proprietary White-Label System',
    pricePrimary: '$5,000',
    priceSecondary: 'Annual Option Only · Zero Split',
    billingNote: '/year · 100% Royalty Sovereignty',
    splitLabel: '100% LABEL / 0% VFOX',
    artistPercent: 100,
    labelPercent: 0,
    badge: '100% ROYALTIES',
    highlight: true,
    ctaLabel: 'License 100% White-Label',
    funnelTarget: 'label',
    features: [
      'Keep 100% of ALL royalties on every track, album, and artist',
      'Full white-label license to Song Clear proprietary systems & 17-agency workflows',
      'AI Label Orchestrator under your independent label domain & brand',
      'API keys, signed webhook event ledger & immutable audit exports',
      'Zero VFOX royalty share — pure enterprise infrastructure ownership',
    ],
  },
];

export const PIPELINE_STAGES = [
  {
    step: 'STAGE 01',
    name: 'INGEST',
    color: '#2EE6A6',
    bullets: [
      '10-Block IMT Master Intake (zero back-and-forth)',
      '24-bit/44.1kHz+ WAV, Instrumental & Underscore stems',
      'Live broadcast & sanctuary setlist sync',
      'USCO Form SR/PA & DAW archive provenance capture',
    ],
  },
  {
    step: 'STAGE 02',
    name: 'MATCH',
    color: '#84F566',
    bullets: [
      '42M+ Global Rights Index cross-referencing',
      'ISRC, ISWC, UPC & IPI/CAE universal resolution',
      'ACR audio fingerprinting (~30s spontaneous match)',
      'Sub-95% confidence human compliance review queue',
    ],
  },
  {
    step: 'STAGE 03',
    name: 'COVER & CLEAR',
    color: '#E3D84B',
    bullets: [
      'Single-pass mapping to all 17 Proprietary Member Portals',
      'Free global DSP distribution under VFOX Island Trust',
      'Pre-stream sanctuary & commercial coverage verification',
      'Partner UGC allowlisting where publisher-enabled',
    ],
  },
  {
    step: 'STAGE 04',
    name: 'RECOVER',
    color: '#FF8552',
    bullets: [
      'Every play & stream becomes a tracked RoyaltyAudit',
      'Retroactive mechanical & digital radio LOD claims',
      'B2B commercial retail & hospitality venue capture',
      'Full exception logging (disputed, resolved, recovered)',
    ],
  },
  {
    step: 'STAGE 05',
    name: 'DISBURSE',
    color: '#FF2E5B',
    bullets: [
      'Stripe Connect Express & ACH/Wire automated rails',
      'Strict integer-cents ledger (gross = fee + net)',
      '10,000 basis-point split enforcement across collaborators',
      'Exportable immutable audit logs for artists & labels',
    ],
  },
];

export const TESTIMONIALS = [
  {
    initials: 'DR',
    color: '#2EE6A6',
    name: 'Pastor Daniel Reyes',
    role: 'WORSHIP PASTOR · GRACEBRIDGE CHURCH (3 CAMPUSES)',
    quote:
      '"Song Clear caught six songs our manual reporting missed in the first month — and our stream hasn\'t been flagged once since."',
  },
  {
    initials: 'AO',
    color: '#FF2E5B',
    name: 'Amara Osei',
    role: 'SONGWRITER · 34 SONGS INDEXED',
    quote:
      '"I saw a church in Nairobi play my song on a Wednesday night — and got paid for it. That has never happened before."',
  },
  {
    initials: 'MW',
    color: '#B8FF4B',
    name: 'Marcus Whitfield',
    role: 'CATALOG DIRECTOR · ESSENTIAL MUSIC PUBLISHING',
    quote:
      '"The audit trail is immaculate. Basis-point splits, 17-agency routing, Stripe disbursement — it\'s the pipeline our catalog deserved."',
  },
];

export const RECENT_DETECTIONS = [
  { title: 'Goodness of God', artist: 'Bethel Music', code: 'LIC #7117726', match: '98%', agency: 'CH-04 · CH-16', delta: '+$412.80' },
  { title: 'Graves Into Gardens', artist: 'Elevation Worship', code: 'ISRC US-EWT-20-00412', match: '96%', agency: 'CH-01 · CH-07', delta: '+$663.23' },
  { title: 'Way Maker', artist: 'Sinach', code: 'LIC #7115744', match: '99%', agency: 'CH-02 · CH-17', delta: '+$829.04' },
  { title: 'Jireh', artist: 'Elevation & Maverick City', code: 'ISWC T-930.442.118-2', match: '94%', agency: 'CH-05 · LOD', delta: '+$479.30' },
  { title: 'Kingdom Anthem (Radio Edit)', artist: 'Coach G Wheeler · VFOX', code: 'IMT-SR-2026-0891', match: '100%', agency: '17/17 CLEARED', delta: '+$1,240.00' },
];

export const KNOWLEDGE_BASE_SECTIONS = [
  {
    id: 'KB-01',
    title: 'Executive Summary & Legal Foundation',
    tag: 'SONGCLEAR · ISR AUTOMATIC',
    summary:
      'Song Clear (ISR Automatic — Intelligence, Surveillance & Reconnaissance for song rights) is built by CoachG & Co. for VFOX Island Trust Digital Media Group / Innovation Labs & Coach G Ai Radio Record Pool (Principal: George Wheeler Jr.).',
    bullets: [
      'Section 110(3) of the U.S. Copyright Act exempts live in-person religious performance, but stops at the sanctuary doors — streaming, recording, and projection trigger mechanical, display, and digital performance rights.',
      'Unified 17-Agency Blanket Registration maps a single verified 10-Block IMT (i-Made-This) submission across all 17 proprietary global royalty agencies — full agency directory & filing workflows unlock exclusively for active members and white-label partners.',
      'Baseline assumption: Works onboarded complete U.S. Copyright Office (Library of Congress) filing (Form SR/PA + deposit copy) for court-admissible statutory ownership proof.',
    ],
  },
  {
    id: 'KB-02',
    title: 'Honest By Design — Automation & Allowlisting Transparency',
    tag: 'LOCKED PRINCIPLE',
    summary:
      'We tell artists, churches, and labels exactly what is automated today — and what requires direct publisher partnerships.',
    bullets: [
      'Fully automated today: 10-Block IMT intake orchestration, global rights index resolution (42M+ works), sanctuary compliance reporting, 17-agency claim packet generation, and basis-point royalty recovery.',
      'Partnership-dependent: Automated UGC video allowlisting is controlled by rights holders, not third-party APIs. Song Clear delivers allowlisting through direct publisher & sub-label partnerships where publisher-enabled.',
      'We never promise a "mute-proof stream" outside verified rights-holder control — radical transparency protects your channel and your catalog.',
    ],
  },
  {
    id: 'KB-03',
    title: 'Platform Architecture (SongClear v2 Hardened Schema)',
    tag: '17 MODELS · 15 ENUMS',
    summary:
      'Engineered with financial-grade ledger invariants so every single basis point and cent reconciles cleanly.',
    bullets: [
      'Tenancy Layer (5 models): Organization, User, Membership, ChurchProfile, PublisherProfile.',
      'Rights & Ingestion Layer (6 models): Work, WorkSplit, Recording, Service, SetlistItem, Detection.',
      'Money & Infrastructure Layer (6 models): RoyaltyAudit, Claim, Payout, PayoutSplit, WebhookEvent, AuditLog.',
      'Invariants: Strict integer-cents accounting (gross = fee + net), 10,000 basis-point split enforcement (100.00% per work), idempotency keys on every claim & payout.',
    ],
  },
  {
    id: 'KB-04',
    title: 'VFOX Island Trust Membership, Buyout & Sub-Label Economics',
    tag: 'ROYALTY STRUCTURE',
    summary:
      'Aligned incentives designed so emerging artists start for under $10/month while established labels scale to 100% royalty sovereignty.',
    bullets: [
      'Artist Basic ($9.95/mo or $99/yr): 60% Artist / 40% VFOX Label split · Free global distribution · Full 17-agency setup & recovery · Optional buyout after 1 year for 3 years of subscription ($297).',
      'Pro Artist / Indie Label ($49/mo): 80% Artist or Label / 20% VFOX Label split · Priority 17-agency setup & recovery · Optional buyout after 1 year for 3 years of subscription ($1,764).',
      'Sub-Label & White-Label Annual Tiers (Annual Only): 90/10 split at $2,500/yr · 95/5 split at $4,000/yr · 100% Sovereign White-Label (0% VFOX split) at $5,000/yr.',
    ],
  },
  {
    id: 'KB-05',
    title: 'Legal Notices & Compliance Disclosures',
    tag: 'COMPLIANCE',
    summary:
      'Important trademark, demo-data, and counsel notices maintained by CoachG & Co LLC.',
    bullets: [
      'Illustrative telemetry: Sample organizations, song detections, and example payout figures shown on the marketing dashboard are illustrative demonstration records.',
      'Trademark notice: The "SongClear" / "Song Clear" mark is subject to USPTO TESS clearance maintained by CoachG & Co LLC.',
      'Not legal advice: Platform workflows organize metadata and agency filings; rights holders should consult qualified entertainment or copyright counsel for jurisdiction-specific advice.',
    ],
  },
];
