/* HABITUS - 6-Month Curriculum Grounded in Thorstein Veblen's "Theory of the Leisure Class" & Curated Masterclasses */

export const HABITUS_PHASES = [
  { 
    month: 1, 
    title: "Month 1: Internal Security & Mindset Rewiring", 
    range: "Days 01–30", 
    focus: "Unshakeable Posture, Brain Rewiring, & Escaping Pecuniary Emulation (Veblen Ch. 1-2, Dispenza, Goggins)" 
  },
  { 
    month: 2, 
    title: "Month 2: The Habit of Wealth & Capital", 
    range: "Days 31–60", 
    focus: "Conspicuous Consumption vs. Asset Equity & 6-Month Execution (Veblen Ch. 4-5, Jim Rohn, Marx)" 
  },
  { 
    month: 3, 
    title: "Month 3: Vocal Presence & Communication", 
    range: "Days 61–90", 
    focus: "Resonant Pitch, High-Value Articulation, & Non-Reactivity (Veblen Ch. 10-11, Myron Golden)" 
  },
  { 
    month: 4, 
    title: "Month 4: Strategic Time & Digital Privacy", 
    range: "Days 91–120", 
    focus: "Conspicuous Leisure, Inaccessibility, & Guardianship of Private Life (Veblen Ch. 3 & 8)" 
  },
  { 
    month: 5, 
    title: "Month 5: Authentic Style & Conviction", 
    range: "Days 121–150", 
    focus: "Canons of Taste, Bespoke Fit, & Dress as Cultural Sovereignty (Veblen Ch. 6 & 7)" 
  },
  { 
    month: 6, 
    title: "Month 6: High-Stakes Composure & Legacy", 
    range: "Days 151–180", 
    focus: "The Instinct of Workmanship, Multi-Generational Legacy, & Values Hierarchy (Veblen Ch. 13-14, Jordan Peterson)" 
  }
];

export const HABITUS_LESSONS = [
  /* =========================================================
     MONTH 1: INTERNAL SECURITY & MINDSET REWIRING (VEBLEN CH. 1-2, DISPENZA, GOGGINS)
     ========================================================= */
  {
    id: 1,
    day: 1,
    month: 1,
    dayTag: "Day 01",
    pillar: "Internal Security & Carriage",
    title: "The Baseline Security Mindset: Escaping Pecuniary Emulation",
    quote: "Wealth is not what you show; it is the internal certainty that you have nothing to prove.",
    readTime: "5 min deep read",
    concept: `In Thorstein Veblen's seminal work, "The Theory of the Leisure Class" (Chapter 2), he defines "pecuniary emulation"—the psychological compulsion to constantly compare one's visible status against others to gain social esteem. In modern culture, this manifests as noisy flexing: wearing loud brand logos, leasing expensive vehicles beyond one's means, and rushing to prove status to strangers.

As Dr. Joe Dispenza teaches in his brain-rewiring masterclasses, your central nervous system gets addicted to emotional validation cycles. When you lack internal security, your body generates stress hormones, causing physical micro-compensations: shoulder hunching, defensive chest puffing, rapid eye movement, or fidgeting.

Habitus breaks this cycle. True upper-echelon distinction begins when your internal baseline security is so high that you no longer run on the treadmill of external validation. You enter every room with physical symmetry: your shoulders drop 1 inch below your stress threshold, your feet anchor firmly, and your gaze remains steady. You do not enter a room to be evaluated; your presence is a settled fact.`,
    takeaways: [
      "Drop your shoulders 1 inch and anchor both feet flat when standing or addressing a group.",
      "Reframe room presence: You are not there to seek validation or flex; your presence is a settled fact.",
      "Eliminate reactive micro-movements (checking your phone repeatedly, tapping fingers, readjusting cuffs)."
    ],
    challenge: {
      action: "The Doorway Entry Pause",
      description: "When entering any building or meeting today, pause at the doorway for 2 full seconds, take a deep breath into your diaphragm, drop your shoulders, and walk in with unhurried pride."
    },
    reflectionPrompt: "In what situations do you feel the urge to prove your status or intelligence to others, and what physical tension arises when you feel that urge?",
    resources: {
      book: { title: "The Theory of the Leisure Class (Chapter 2: Pecuniary Emulation)", author: "Thorstein Veblen", excerpt: "The motive that lies at the root of ownership is emulation; and the same motive of emulation continues active in the further development of the institution. Possession of wealth confers honour; it is an invidious distinction." },
      website: { title: "The Economic Sociology of Status & Distinction", url: "https://www.investopedia.com/terms/c/conspicuous-consumption.asp" },
      video: { title: "Dr. Joe Dispenza: How To Brainwash Yourself For Success & Destroy Negative Thoughts", source: "YouTube (Jay Shetty / Dispenza)", url: "https://youtu.be/d7sUWwHugg8" }
    },
    socialCaption: "True wealth is a mental habit long before it ever touches what you wear. Escaping pecuniary emulation and entering every room with unshakeable baseline security. Day 01 of HABITUS."
  },
  {
    id: 2,
    day: 2,
    month: 1,
    dayTag: "Day 02",
    pillar: "Internal Security & Carriage",
    title: "Unshakeable Mental Toughness & Eye Cadence",
    quote: "The hurried eye reveals anxiety; the steady gaze commands respect.",
    readTime: "5 min deep read",
    concept: `As David Goggins emphasizes in his mental toughness masterclasses, self-mastery requires taking control of the mind under pressure. Physical habitus extends directly into visual rhythm and ocular control. Veblen noted that high-status individuals display an unhurried, composed bearing that signals immunity from panic.

In insecure social dynamics, individuals exhibit 'hyper-vigilant eye cadence'—their gaze darts rapidly between people, seeking approval or scanning for social hierarchies.

Commanding presence utilizes 'anchored visual cadence'. When speaking or listening, hold steady, relaxed eye contact for 3-4 seconds before slowly shifting your gaze horizontally. Never look down to break eye contact; looking down signals submissiveness.`,
    takeaways: [
      "Never break eye contact by dropping your chin or looking at the floor.",
      "Keep your jaw unclenched and brow smooth during intense conversations.",
      "Walk at a pace 10% slower than the crowd around you."
    ],
    challenge: {
      action: "The Anchored Eye Contact Practice",
      description: "In your next 3 conversations today, maintain steady eye contact without blinking nervously. Observe how the other person relaxes and meets your composure."
    },
    reflectionPrompt: "How does your body react when someone holds steady, respectful eye contact with you?",
    resources: {
      book: { title: "The 48 Laws of Power (Law 28: Enter Action with Boldness)", author: "Robert Greene", excerpt: "Your fears of what others think of you are a mirror of your own self-doubt. Bold posture and steady eyes transform the frame instantly." },
      website: { title: "Non-Verbal Communication in High-Stakes Diplomacy", url: "https://www.pon.harvard.edu/executive-education" },
      video: { title: "David Goggins: The Most Eye Opening 10 Minutes Of Your Life", source: "YouTube (Goggins Masterclass)", url: "https://youtu.be/TLKxdTmk-zc" }
    },
    socialCaption: "The hurried eye reveals anxiety; the steady gaze commands respect. Moving 10% slower and holding an anchored eye cadence. Create your account on HABITUS to unlock the 6-month journey."
  },

  /* =========================================================
     MONTH 2: THE HABIT OF WEALTH & CAPITAL (VEBLEN CH. 4-5, JIM ROHN)
     ========================================================= */
  {
    id: 31,
    day: 31,
    month: 2,
    dayTag: "Day 31",
    pillar: "Habit of Wealth & Capital",
    title: "Conspicuous Consumption vs. True Asset Sovereignty",
    quote: "The truly affluent build cashflow and equity; the pretend affluent buy things to look like they have cashflow.",
    readTime: "6 min deep read",
    concept: `Chapter 4 of Veblen's "Theory of the Leisure Class" introduced the term "Conspicuous Consumption"—the practice of purchasing expensive goods primarily to display wealth and superior pecuniary standing to observers. In modern flex culture, people spend 90% of their earnings on depreciating assets to construct an illusion of prosperity.

As Jim Rohn outlines in his 6-Month Success Plan masterclass, financial discipline requires separating lifestyle display from true capital accumulation.

Habitus breaks this trap. True upper-echelon habitus shifts from conspicuous waste to asset sovereignty. Every dollar is treated as working capital deployed into productive assets: equity, real estate, cash reserves, and high-value skills. When you own your time, business, and assets, you feel zero desire to flex for strangers.`,
    takeaways: [
      "Prioritize equity ownership (real estate, liquid reserves, business equity) over consumer flexing.",
      "Calculate luxury purchases in 'hours of freedom' rather than dollar amounts.",
      "Enforce the 72-Hour Rule: wait 3 full days before making any non-essential purchase over $200."
    ],
    challenge: {
      action: "The Capital Redirection Audit",
      description: "Review your last month of discretionary spending. Identify 2 purchases made for external impression rather than genuine utility or joy, and redirect those exact funds into an investment account today."
    },
    reflectionPrompt: "How does your relationship with money transform when you view capital as freedom and legacy rather than spending power?",
    resources: {
      book: { title: "The Theory of the Leisure Class (Chapter 4: Conspicuous Consumption)", author: "Thorstein Veblen", excerpt: "Conspicuous consumption of valuable goods is a means of reputability to the gentleman of leisure..." },
      website: { title: "The Psychology of Money & Asset Allocation", url: "https://www.investopedia.com/asset-allocation" },
      video: { title: "Jim Rohn: Transform Your Life With This 6 Month Success Plan", source: "YouTube (Jim Rohn Motivation)", url: "https://youtu.be/-T8w4xiPS-E" }
    },
    socialCaption: "Spending money to impress strangers is financial insecurity. Deploying capital into equity, ownership, and freedom is true distinction. Sign up on HABITUS to build the habit of wealth."
  },

  /* =========================================================
     MONTH 3: VOCAL PRESENCE & COMMUNICATION (MYRON GOLDEN, VEBLEN CH. 10)
     ========================================================= */
  {
    id: 61,
    day: 61,
    month: 3,
    dayTag: "Day 61",
    pillar: "Vocal Presence & Cadence",
    title: "Leveling Up Communication & High-Value Articulation",
    quote: "Your income and status level up when your vocal clarity and communication frame level up.",
    readTime: "5 min deep read",
    concept: `As Myron Golden teaches in "Leveling Up Your Life = Leveling Up Your Communication", your earning capacity and social status are directly capped by your ability to articulate ideas with clarity and conviction.

In Chapter 10 of Veblen's work ("Modern Survivals of Prowess"), he details how loud shouting and aggressive posturing are remnants of crude barbarian status contests.

Commanding vocal habitus relies on chest resonance, clean enunciation, and deliberate pauses. By slowing your cadence by 15% and eliminating filler words ('um', 'like', 'you know'), you project authority in every room.`,
    takeaways: [
      "Breathe through your nose into your diaphragm to ground your speaking pitch.",
      "Speak at a measured 130 words per minute with clean consonant enunciation.",
      "Pause for 3 full seconds before answering high-stakes questions."
    ],
    challenge: {
      action: "The High-Value Articulation Practice",
      description: "In your next 2 phone calls or meetings, eliminate all filler words and pause 3 seconds before answering questions."
    },
    reflectionPrompt: "How does your confidence change when you speak with deliberate pauses and zero filler words?",
    resources: {
      book: { title: "The Fine Art of Small Talk & Vocal Authority", author: "Debra Fine", excerpt: "Authority is not volume; authority is clarity, measured cadence, and the courage to remain silent." },
      website: { title: "How To Speak Confidently & Articulate Your Thoughts Like a Pro", url: "https://youtu.be/XsjBN2oQl4M" },
      video: { title: "Myron Golden: Leveling Up Your Life = Leveling Up Your Communication", source: "YouTube (Myron Golden)", url: "https://youtu.be/aarS5GlsX3s" }
    },
    socialCaption: "Your income and status level up when your vocal clarity and communication frame level up. Grounding my speech on HABITUS today."
  },

  /* =========================================================
     MONTH 4: STRATEGIC TIME & PRIVACY (VEBLEN CH. 3 & 8)
     ========================================================= */
  {
    id: 91,
    day: 91,
    month: 4,
    dayTag: "Day 91",
    pillar: "Strategic Time & Privacy",
    title: "Conspicuous Leisure & Guardianship of Time",
    quote: "Your presence should be a rare privilege, not a public commodity.",
    readTime: "5 min deep read",
    concept: `In Chapter 3 ("Conspicuous Leisure"), Veblen analyzes how non-productive expenditure of time historically served as proof of status. In modern digital culture, however, the constant broadcasting of your daily schedule, whereabouts, and social activities cheapens your aura.

Upper-echelon habitus practices 'Strategic Inaccessibility'. Protect 2 uninterrupted hours daily for high-value mental work, physical conditioning, and deep reflection. Keep your moves quiet until results speak for themselves.`,
    takeaways: [
      "Keep personal goals and financial moves private until executed.",
      "Master the graceful 'No': 'Thank you for thinking of me, but I am unavailable.'",
      "Protect 2 uninterrupted hours daily for deep work and self-mastery."
    ],
    challenge: {
      action: "The Stealth Protocol",
      description: "For the next 24 hours, post zero updates on social media. Keep your location, wins, and daily routine completely private."
    },
    reflectionPrompt: "What boundaries do you need to set to reclaim your time and keep your personal life private?",
    resources: {
      book: { title: "The Theory of the Leisure Class (Chapter 3: Conspicuous Leisure)", author: "Thorstein Veblen", excerpt: "Abstention from labour is the conventional evidence of wealth and is therefore the conventional mark of social standing." },
      website: { title: "Digital Privacy & Personal Security Blueprint", url: "https://www.privacyguides.org" },
      video: { title: "The Art of Strategic Inaccessibility & Boundary Setting", source: "YouTube / Harvard Business Review" }
    },
    socialCaption: "Your time and privacy are your highest-value assets. Move in quiet confidence. Sign up on HABITUS to build personal sovereignty."
  },

  /* =========================================================
     MONTH 5: AUTHENTIC STYLE & CONVICTION (VEBLEN CH. 6 & 7)
     ========================================================= */
  {
    id: 121,
    day: 121,
    month: 5,
    dayTag: "Day 121",
    pillar: "Authentic Style & Expression",
    title: "Pecuniary Canons of Taste vs. True Aesthetic Beauty",
    quote: "True beauty is not expensiveness; true beauty is harmony of drape, fit, and posture.",
    readTime: "5 min deep read",
    concept: `In Chapter 6 ("Pecuniary Canons of Taste"), Veblen delivers a sharp critique: people often confuse the 'expensiveness' of an item with its 'beauty'. Society conditions us to admire goods simply because they cost a fortune, even if they are aesthetically gaudy or poorly designed.

Habitus untangles beauty from price tag. A $5,000 off-the-rack jacket with poor shoulder alignment looks inferior to a $500 jacket perfectly altered by a master tailor to drape cleanly over your frame. True aesthetic beauty lies in proportion, tactile fabric quality, and carrying every piece with physical pride.`,
    takeaways: [
      "Never evaluate an outfit by its price tag or brand label.",
      "Prioritize bespoke tailoring, fabric breathability, and drape harmony.",
      "Develop your own discerning eye for genuine craftsmanship over brand hype."
    ],
    challenge: {
      action: "The Tailoring Audit",
      description: "Take 2 garments from your closet to a local master tailor today to adjust sleeve length, shoulder fit, or waist taper."
    },
    reflectionPrompt: "How often have you judged an item's beauty by its cost rather than its actual fit and craftsmanship?",
    resources: {
      book: { title: "The Theory of the Leisure Class (Chapter 6: Pecuniary Canons of Taste)", author: "Thorstein Veblen", excerpt: "The superior gratification derived from costly products is commonly a gratification of our sense of costliness masquerading under the name of beauty." },
      website: { title: "Master Class in Menswear Fit & Fabric Drape", url: "https://www.permanentstyle.com" },
      video: { title: "Bespoke Tailoring vs. Off-The-Rack Myths", source: "YouTube / Kirby Allison" }
    },
    socialCaption: "True beauty is not expensiveness; true beauty is harmony of drape, fit, and posture. Tailoring over brand labels. #StyleSovereignty #Bespoke"
  },

  /* =========================================================
     MONTH 6: HIGH-STAKES COMPOSURE & LEGACY (VEBLEN CH. 13-14, PETERSON)
     ========================================================= */
  {
    id: 151,
    day: 151,
    month: 6,
    dayTag: "Day 151",
    pillar: "Unshakeable Composure",
    title: "Fixing Yourself & Establishing a Hierarchy of Values",
    quote: "Before you attempt to order the world, establish absolute order in your personal habits, posture, and values.",
    readTime: "6 min deep read",
    concept: `As Dr. Jordan Peterson emphasizes in his self-mastery lectures ("Fix Yourself Before It's Too Late"), true character requires establishing a strict internal hierarchy of values and taking total responsibility for your life.

In Chapter 13 of Veblen's work ("Survivals of the Non-Invidious Interest"), he identifies the "Instinct of Workmanship"—the innate human impulse toward constructive action, quality, and group flourishing, uncorrupted by status games.

When faced with disrespect or social friction, the unrefined mind reacts with anger or defensiveness. High habitus reclaims the instinct of workmanship over predatory noise. You remain calm, observant, and non-reactive. Non-reactivity is supreme strength.`,
    takeaways: [
      "Respond to emotional provocation with a calm, neutral stare and a 2-second pause.",
      "Establish an unshakeable daily routine for health, capital investment, and learning.",
      "Never match someone else's chaotic energy; force them to meet your calm frequency."
    ],
    challenge: {
      action: "The Values Hierarchy Audit",
      description: "Write down your top 3 non-negotiable personal values today (e.g., Integrity, Capital Sovereignty, Physical Poise) and audit your habits against them."
    },
    reflectionPrompt: "What personal habit must you fix today to align with your highest values?",
    resources: {
      book: { title: "12 Rules for Life: An Antidote to Chaos", author: "Jordan B. Peterson", excerpt: "Stand up straight with your shoulders back. To stand up straight with your shoulders back is to accept the responsibility of life with open eyes." },
      website: { title: "Jordan Peterson Masterclass: Hierarchy of Values & Purpose", url: "https://youtu.be/MVGJeGWZoy4" },
      video: { title: "Jordan Peterson: Fix Yourself Before It's Too Late", source: "YouTube (Jordan Peterson)", url: "https://youtu.be/MVGJeGWZoy4" }
    },
    socialCaption: "Stand up straight with your shoulders back. Fix your habits, align your values, and command your life. #SelfMastery #Habitus"
  }
];
