/* HABITUS - Mental-First Habitus & Distinction Application Logic */

const HABITUS_PHASES = [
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

function generate180HabitusLessons() {
  const monthData = [
    {
      month: 1,
      pillar: "Bourdieu, Veblen, & Jim Rohn: Embodied Habitus",
      author: "Pierre Bourdieu, Thorstein Veblen, & Jim Rohn",
      pdf: "Sociology and Consumption Thought Paper.pdf / The Theroy of the Leisure Class.pdf / The Five Major Pieces to the Life Puzzle (Jim Rohn).pdf",
      topics: [
        { title: "The Baseline Security Mindset: Escaping Pecuniary Emulation", quote: "Wealth is not what you show; it is the internal certainty that you have nothing to prove.", concept: "In Thorstein Veblen's seminal work, 'The Theory of the Leisure Class' (Chapter 2), he defines 'pecuniary emulation'—the psychological compulsion to constantly compare one's visible status against others to gain social esteem. In modern culture, this manifests as noisy flexing: wearing loud brand logos, leasing expensive vehicles beyond one's means, and rushing to prove status to strangers.\n\nAs Pierre Bourdieu demonstrates in his analysis of Habitus and Cultural Capital, your central nervous system gets addicted to emotional validation cycles. When you lack internal security, your body generates stress hormones, causing physical micro-compensations: shoulder hunching, defensive chest puffing, rapid eye movement, or fidgeting.\n\nAs Jim Rohn emphasizes in 'The Five Major Pieces to the Life Puzzle', your daily philosophy sets the sail for your life direction. Success is a few simple disciplines practiced every day. Habitus breaks the emulation cycle. True upper-echelon distinction begins when your internal baseline security is so high that you no longer run on the treadmill of external validation. You enter every room with physical symmetry." },
        { title: "Unshakeable Mental Toughness & Eye Cadence", quote: "The hurried eye reveals anxiety; the steady gaze commands respect.", concept: "As Erving Goffman details in 'The Presentation of Self in Everyday Life', non-verbal communication and visual rhythm dictate how social authority is assigned. Veblen noted that high-status individuals display an unhurried, composed bearing that signals immunity from panic.\n\nIn insecure social dynamics, individuals exhibit 'hyper-vigilant eye cadence'—their gaze darts rapidly between people, seeking approval or scanning for social hierarchies.\n\nCommanding presence utilizes 'anchored visual cadence'. When speaking or listening, hold steady, relaxed eye contact for 3-4 seconds before slowly shifting your gaze horizontally. Never look down to break eye contact; looking down signals submissiveness." },
        { title: "Embodied Capital & The Physics of Posture", quote: "Posture is the physical accent of your internal security.", concept: "Bourdieu's concept of 'embodied capital' highlights how class and distinction are written into the body—through posture, gait, and somatic ease. Slouching or fidgeting communicates lack of baseline security." },
        { title: "Eliminating Micro-Fidgets & Nervous Energy", quote: "Stillness is the loudest statement in a noisy room.", concept: "Goffman's expressive control requires eliminating unmeant gestures: tapping fingers, readjusting cuffs, or checking phones rapidly during conversations." },
        { title: "The Unhurried Walk: Speed Control in Crowded Rooms", quote: "A gentleman never rushes; panic is the mark of the overwhelmed.", concept: "Walking 10% slower than the surrounding crowd forces the room to adjust to your cadence rather than reactively matching external chaos." },
        { title: "Neutral Facial Expressions Under Pressure", quote: "Equanimity in face and voice renders you unassailable.", concept: "Maintaining a smooth brow and unjawed mouth during confrontational moments preserves energy and prevents emotional leakage." },
        { title: "Diaphragmatic Breath & Stress Elevation Drop", quote: "Drop your shoulders 1 inch below your tension baseline.", concept: "Deep abdominal breathing activates the parasympathetic nervous system, lowering vocal pitch and steadying physical posture." },
        { title: "Room Entry Symmetry & Unhurried Pauses", quote: "Pause at the threshold before occupying space.", concept: "Pausing 2 full seconds at any doorway allows your visual field to anchor, signaling calm ownership of your presence." },
        { title: "De-escalating Social Anxiety Through Physical Grounding", quote: "Anchor both feet flat; let gravity handle your anxiety.", concept: "When feeling social pressure, press both soles firmly into the floor. Somatic grounding instantly reduces elevated heart rates." },
        { title: "Non-Reactivity to Provocation & Sarcasm", quote: "Disrespect demands an unhurried stare, never a quick retort.", concept: "Responding to provocation with a 3-second silent pause forces the aggressor to sit in the awkwardness of their own hostility." },
        { title: "Standing Ground: Foot Anchoring & Weight Distribution", quote: "Distinguish yourself by standing balanced, not defensive.", concept: "Weight evenly distributed across both hips creates an unshakeable physical stance." },
        { title: "The Quiet Handshake & Physical Contact Boundaries", quote: "A calm, firm grip without aggressive squeezing signals true poise.", concept: "Avoid power-grip overcompensation. Deliver a firm, warm, 2-second grip with direct eye contact." },
        { title: "Listening Without Intercepting or Nodding Excessively", quote: "Over-nodding is seeking approval; listening in stillness commands respect.", concept: "Bourdieu noted that subordinate individuals over-compensate with agreeable nods. Listen with calm, neutral head posture." },
        { title: "Overcoming the Need for External Approval", quote: "The approval you seek from strangers is a tax on your sovereignty.", concept: "Veblen's pecuniary emulation feeds on external applause. Reframe your internal benchmark to self-respect." },
        { title: "Baseline Security in High-Stakes Environments", quote: "In executive boardrooms, the quietest person often holds the frame.", concept: "High status is not loud or aggressive; it is settled, deliberate, and unhurried." },
        { title: "Silent Presence: Occupying Space Without Speaking", quote: "Silence is not empty; it is filled with authority.", concept: "Practice sitting in group meetings for 10 minutes without speaking unless spoken to, maintaining relaxed eye contact." },
        { title: "Eliminating Defensive Shoulder Elevation", quote: "Stress lifts shoulders; baseline security drops them.", concept: "Check shoulder elevation hourly. Drop them deliberately into their natural anatomical sockets." },
        { title: "Unblinking Eye Contact & Horizontal Sight Traces", quote: "Never glance down when breaking eye contact; glance sideways.", concept: "Glancing down signals guilt or submission. Glancing horizontally maintains equal status framing." },
        { title: "The 3-Second Stillness Exercise Before Action", quote: "Pause before acting; urgency is an illusion.", concept: "Before opening a door, answering a phone, or replying to an email, count to 3 silently while relaxing your hands." },
        { title: "Disengaging from Status Competitions", quote: "The only winning move in an invidious status game is not to play.", concept: "When others brag about cars, watches, or connections, respond with warm neutrality: 'That sounds wonderful for you.'" },
        { title: "Decoupling Self-Worth from Public Praise", quote: "Praise and blame are two sides of the same external distraction.", concept: "Treat compliments with gracious brevity ('Thank you') without letting them inflate your ego or alter your daily discipline." },
        { title: "Developing Physical Grace Under Fatigue", quote: "Character is revealed when exhaustion sets in.", concept: "Maintain your upright spine and relaxed shoulders even at the end of a demanding 14-hour workday." },
        { title: "The Art of Quiet Sitting Position & Leg Alignment", quote: "Sit with relaxed dignity, avoiding slumping or aggressive leg-sprawling.", concept: "Proper seated posture respects your own frame and the shared social environment." },
        { title: "Resisting Emotional Contagion in Heated Meetings", quote: "Be the thermostat that sets the temperature, not the thermometer that reacts.", concept: "When others raise their voices or speak rapidly, intentionally lower your pitch and slow your words." },
        { title: "Restoring Baseline Posture After Sudden Stress", quote: "When startled, reset within 5 seconds: breath, shoulders, eyes.", concept: "Develop a rapid Somatic Reset Trigger: deep exhale, drop shoulders, anchor feet." },
        { title: "Navigating Intimidating Spaces with Quiet Ownership", quote: "You belong in every room you enter by virtue of your dignity.", concept: "Goffman's front-stage confidence relies on acting as if your presence is natural and expected." },
        { title: "The Silent Walk: Evening Mindset Integration", quote: "Walk 20 minutes in silence every evening to process the day.", concept: "A daily evening walk without headphones allows your nervous system to process social interactions and reset baseline security." },
        { title: "Micro-Somatic Reset Techniques", quote: "Release jaw tension, soften the brow, uncurl fingers.", concept: "Perform body scans 3 times daily to release unconscious muscle tension." },
        { title: "Cultivating Internal Certainty Over Visible Display", quote: "Unseen substance beats visible pretense every single time.", concept: "Shipler's analysis of dignity shows that true self-worth relies on internal integrity, not borrowed status." },
        { title: "Month 1 Mastery: The Unshakeable Physical Baseline", quote: "You have built the somatic foundation of quiet distinction.", concept: "Synthesize 30 days of physical carriage, grounded eye contact, and unhurried poise into a permanent daily habitus." }
      ]
    },
    {
      month: 2,
      pillar: "Veblen, Douglas, & Jim Rohn: Habit of Wealth & Capital",
      author: "Thorstein Veblen, Mary Douglas, & Jim Rohn",
      pdf: "The Theroy of the Leisure Class.pdf / world-of-goods.pdf / 7 Strategies for Wealth & Happiness (Jim Rohn).pdf",
      topics: [
        { title: "Conspicuous Consumption vs. True Asset Sovereignty", quote: "The truly affluent build cashflow and equity; the pretend affluent buy things to look like they have cashflow.", concept: "Chapter 4 of Veblen's 'Theory of the Leisure Class' introduced 'Conspicuous Consumption'. True upper-echelon habitus shifts from conspicuous waste to asset sovereignty.\n\nAs Jim Rohn teaches in '7 Strategies for Wealth & Happiness', financial independence requires allocating capital into productive assets first, before lifestyle spending." },
        { title: "Goods as Communications Media & Marking Services", quote: "Goods are needed for making visible and stable the categories of culture.", concept: "Mary Douglas & Baron Isherwood demonstrate that objects serve as information signals marking rituals, relationships, and values." },
        { title: "The 72-Hour Rule for Non-Essential Acquisitions", quote: "Impulse is the enemy of equity; delay creates clarity.", concept: "Wait 3 full days before making any non-essential purchase over $200 to eliminate emotional spending traps." },
        { title: "Escaping the Treadmill of Lifestyle Inflation", quote: "As income rises, let equity rise while lifestyle stays lean.", concept: "Resist increasing your overhead every time your revenue increases. Channel excess cashflow into productive capital." },
        { title: "Calculating Purchase Cost in Freedom Hours", quote: "Price is not in dollars; price is in hours of your life.", concept: "Divide any purchase price by your hourly net earnings to see how many days of life freedom you are trading for that item." },
        { title: "Capital Allocation: Productive Assets Over Status Symbols", quote: "Own assets that generate revenue while you sleep.", concept: "Prioritize equity, dividend-yielding assets, real estate, and skill acquisition over depreciating consumer goods." },
        { title: "Auditing Subscriptions & Silent Financial Leaks", quote: "Small leaks sink great ships; audit every recurring charge.", concept: "Review bank statements monthly to eliminate auto-renewing software, memberships, and unused services." },
        { title: "Replacing Emotional Shopping with Physical Discipline", quote: "When stressed, hit the gym or take a walk—never open shopping apps.", concept: "Recognize shopping as a dopamine fix for stress. Replace it with physical exercise or creative work." },
        { title: "The Psychology of Liquid Cash Reserves", quote: "6 months of liquid runway gives you unshakeable negotiation power.", concept: "Having liquid reserves allows you to say 'No' to bad deals, toxic clients, and compromised positions." },
        { title: "Unbranding Household Goods & Everyday Tools", quote: "Remove loud labels from your living space to cultivate visual peace.", concept: "Transfer soaps, detergents, and kitchen items into sleek glass or ceramic dispensers to eliminate visual marketing clutter." },
        { title: "Building Generational Asset Equity (Bourdieu Capital)", quote: "Pass down knowledge, assets, and capital structures to the next generation.", concept: "Bourdieu's economic capital must be paired with cultural capital to ensure multi-generational wealth preservation." },
        { title: "Dignity Under Scarcity (David K. Shipler)", quote: "Dignity is built through internal discipline, quiet integrity, and financial self-respect.", concept: "David Shipler's 'The Working Poor' highlights how defensive spending traps individuals; quiet fiscal restraint restores dignity." },
        { title: "The Illusion of Debt-Fueled Luxury", quote: "Financing luxury items is paying interest on pretense.", concept: "Never use high-interest debt or credit to purchase clothing, vacations, or status items." },
        { title: "Investing in High-Return Skill Acquisitions", quote: "Your highest ROI investment is expanding your own capability.", concept: "Channel capital into courses, books, executive coaching, and technical skills that multiply your earning power." },
        { title: "Curating a Tight Consumption Set", quote: "Fewer, higher quality objects create mental clarity.", concept: "Douglas's anthropology of consumption advocates for a streamlined set of high-utility, well-crafted possessions." },
        { title: "Deconstructing Brand Marketing & Status Traps", quote: "Marketing targets insecurity; discernment buys utility and craft.", concept: "Analyze advertisements critically to recognize how brands exploit human fears of social inadequacy." },
        { title: "The Quiet Investor: Stealth Wealth Operations", quote: "Build wealth silently; let your net worth be your private secret.", concept: "Avoid broadcasting financial wins or investment balances to acquaintances or social media followers." },
        { title: "Reinvestment Protocols for Business & Career Gains", quote: "Reinvest 50% of unexpected windfall gains directly into core assets.", concept: "When receiving bonuses or windfalls, lock away at least half into long-term investments before spending." },
        { title: "Financial Sovereignty as Mental Peace", quote: "Zero debt and liquid reserves create absolute mental freedom.", concept: "True luxury is sleeping peacefully knowing your financial foundation is unassailable." },
        { title: "Distinguishing Genuine Utility from Invidious Display", quote: "Ask: 'Would I buy this if no one else ever saw it?'", concept: "Veblen's test for invidious consumption: if an item loses value when unseen, it is a status flex, not genuine preference." },
        { title: "Capital Guardianship: Protecting Hard-Earned Savings", quote: "Capital preservation comes before speculative gain.", concept: "Avoid get-rich-quick schemes, high-risk gambles, and peer pressure investments." },
        { title: "Eliminating Impulsive Social Spending", quote: "Do not buy expensive rounds or host lavish events to buy affection.", concept: "True friends value your presence, conversation, and character—not your willingness to pay the tab." },
        { title: "Long-Term Horizon Thinking in Asset Management", quote: "Think in decades, not quarters; wealth is compounding over time.", concept: "Adopt a 10-year horizon for investments, careers, and personal skill development." },
        { title: "Building a Personal Balance Sheet Habit", quote: "Track your Net Worth monthly with cold, objective accuracy.", concept: "Maintain a clean spreadsheet tracking Assets vs Liabilities. What gets measured gets optimized." },
        { title: "The True Cost of Maintaining High-Status Possessions", quote: "Expensive items demand expensive maintenance, insurance, and worry.", concept: "Factor in storage, maintenance, insurance, and mental bandwidth before acquiring high-maintenance assets." },
        { title: "Minimalist Consumption & High Quality Standards", quote: "Buy once, buy right; quality outlasts trends.", concept: "Invest in well-made items that last decades rather than disposable cheap items bought repeatedly." },
        { title: "Escaping Pecuniary Comparison in Social Circles", quote: "Your journey is unique; comparing financial benchmarks breeds anxiety.", concept: "Refuse to compete with colleagues or neighbors on house size, vehicle models, or vacation flexes." },
        { title: "Strategic Philanthropy & Silent Generosity", quote: "Give silently without demanding public acknowledgment or tax flexes.", concept: "True nobility supports community, arts, and loved ones without needing a press release or plaque." },
        { title: "Financial Resilience in Economic Downturns", quote: "Prepare during abundance so you thrive during scarcity.", concept: "Stress-test your budget for economic downturns by keeping fixed overhead lean." },
        { title: "Month 2 Mastery: The Habit of Wealth & Asset Equity", quote: "You have established the psychological and practical habit of true wealth.", concept: "Celebrate 60 days of financial discipline, asset equity focus, and escaping conspicuous consumption." }
      ]
    },
    {
      month: 3,
      pillar: "Goffman & Dale Carnegie: Vocal Presence & Influence",
      author: "Erving Goffman & Dale Carnegie",
      pdf: "the-presentation-of-self-in-everyday-life.pdf / How-To-Win-Friends-And-Influence-People.pdf",
      topics: [
        { title: "Leveling Up Communication & High-Value Articulation", quote: "Your income and status level up when your vocal clarity and communication frame level up.", concept: "Goffman's dramaturgical model and Dale Carnegie's rules of influence show how interpersonal frame control relies on vocal pitch, active listening, and genuine empathy." },
        { title: "Chest Resonance & Lowering Vocal Pitch", quote: "Speak from the diaphragm, not the throat.", concept: "Deep, resonant vocal tone signals physiological calm and instinctual authority." },
        { title: "The 3-Second Unhurried Pause Before Answering", quote: "Silence before speaking shows you are processing, not panicking.", concept: "Pause 3 seconds before answering questions to project thoughtful composure." },
        { title: "Eradicating Filler Words & Becoming a Genuine Listener (Carnegie)", quote: "Listen 80% of the time; talk in terms of the other person's interests.", concept: "Dale Carnegie's core rule: Become genuinely interested in other people. Replace filler words with attentive listening." },
        { title: "Front Stage Impression Management (Goffman Dramaturgy)", quote: "Every interaction is a performance; manage your expressive frame.", concept: "Maintain consistent vocal tone, posture, and poise during professional performances." },
        { title: "Vocal Cadence: Speaking at 130 Words Per Minute", quote: "Slowing your speech rate increases your perceived intelligence and authority.", concept: "Rushing speech indicates fear of being interrupted. Speak deliberately." },
        { title: "Articulating Complex Ideas with Conciseness", quote: "Brevity is the hallmark of mastery; avoid rambling.", concept: "State your core point first, provide 2 supporting facts, and stop speaking." },
        { title: "Commanding the Room Without Raising Your Volume", quote: "When you drop your volume slightly, people lean in to listen.", concept: "Power is not shouting; power is absolute vocal clarity and measured pitch." },
        { title: "The Power of Strategic Silence & Avoiding Argument Traps (Carnegie)", quote: "The only way to get the best of an argument is to avoid it.", concept: "Dale Carnegie highlights that arguments alienate allies. Use quiet silence and reframing instead of defensive arguing." },
        { title: "Handling Interruptions with Calm Authority", quote: "Hold your hand up gently and continue your sentence at an unhurried pace.", concept: "Never shout over an interrupter; maintain your rhythm or pause and smile." },
        { title: "Eliminating Upspeak & Question-Tone Endings", quote: "End statements with a descending vocal inflection.", concept: "Upspeak makes declarations sound like questions, undermining conviction." },
        { title: "High-Stakes Q&A: Structure & Executive Presence", quote: "Acknowledge, reframe, deliver facts, stop.", concept: "Use structured frameworks to answer unexpected high-stakes questions." },
        { title: "Listening Deeply: The 80/20 Vocal Ratio", quote: "Listen 80% of the time; speak 20% with maximum impact.", concept: "High-status individuals gather information before offering definitive perspectives." },
        { title: "Navigating Disagreements Without Emotional Leakage", quote: "Disagree with ideas, never with human dignity.", concept: "Keep your tone warm and objective even when rejecting a proposal." },
        { title: "Storytelling Frame: Structure, Tension, & Resolution", quote: "Engage minds through compelling, succinct narrative arcs.", concept: "Master 60-second storytelling formats for presentations and social settings." },
        { title: "Vocal Warmups for Maximum Resonant Clarity", quote: "Warm up your vocal cords before major presentations.", concept: "Perform hums and diaphragmatic breathing exercises before morning calls." },
        { title: "Telephone & Video Call Authority Techniques", quote: "Look into the camera lens; articulate consonants clearly.", concept: "Digital presence requires deliberate posture, eye-level cameras, and crisp audio." },
        { title: "Reframer Technique: Shifting Hostile Questions", quote: "Reframe aggressive queries into constructive strategic dialogue.", concept: "'The fundamental question we must address is...' redirects hostile frames." },
        { title: "The Calm Vocal Response to Aggressive Noise", quote: "Lower your pitch as the room raises its volume.", concept: "Contrasting chaos with deep calm forces others to lower their register." },
        { title: "High-Value Pitching & Offer Articulation", quote: "State your value proposition with zero hesitation or self-deprecation.", concept: "Present offers with quiet conviction and clear return on investment." },
        { title: "Articulating Personal Boundaries Firmly", quote: "A firm 'No' requires no elaborate excuse or apology.", concept: "'I am unable to commit to that at this time' is a complete statement." },
        { title: "Non-Verbal Vocal Cues: Laughter & Tone Control", quote: "Avoid nervous chuckle punctuation at the end of sentences.", concept: "Nervous laughter softens hard points. Speak your point and hold frame." },
        { title: "Avoiding Over-Explanation & Apologetic Openings", quote: "Never start a sentence with 'I might be wrong, but...'", concept: "State your perspective cleanly without pre-emptive self-sabotage." },
        { title: "Masterclass in Executive Briefing Format", quote: "BLUF: Bottom Line Up Front.", concept: "Deliver conclusions first, followed by key evidence and recommended actions." },
        { title: "The Art of Asking Incisive, High-Level Questions", quote: "Great leaders ask questions that uncover root causes.", concept: "Ask 'What is the primary constraint holding us back?' to steer meetings." },
        { title: "Vocal Stamina in Long High-Stakes Meetings", quote: "Hydrate and maintain relaxed neck alignment to prevent strain.", concept: "Keep posture aligned to maintain vocal power across 4-hour sessions." },
        { title: "De-escalating Heated Conflicts with Measured Pitch", quote: "Speak at half-speed and 10% lower pitch during crises.", concept: "Slowing your tempo de-escalates panic in team members." },
        { title: "Expressive Control Under Hostile Interrogation", quote: "Maintain unblinking poise; never let them see you sweat.", concept: "Goffman's front stage discipline: maintain serene facial expressions under fire." },
        { title: "Month 3 Mastery: Vocal Authority & Frame Control", quote: "Your voice is a honed instrument of authority and precision.", concept: "Celebrate 90 days of mastering vocal resonance, articulate cadence, and front-stage poise." }
      ]
    },
    {
      month: 4,
      pillar: "Veblen & Goffman: Strategic Time & Privacy",
      author: "Thorstein Veblen & Erving Goffman",
      pdf: "The Theroy of the Leisure Class.pdf / the-presentation-of-self-in-everyday-life.pdf",
      topics: [
        { title: "Conspicuous Leisure & Guardianship of Time", quote: "Your presence should be a rare privilege, not a public commodity.", concept: "Veblen's Conspicuous Leisure and Goffman's Audience Segregation require protecting your private sanctuary." },
        { title: "Strategic Inaccessibility: The Power of Being Hard to Reach", quote: "Constant availability cheapens your aura.", concept: "Do not respond to non-urgent messages instantly. Batch communication into scheduled windows." },
        { title: "Digital Privacy & Protecting Your Personal Information", quote: "Guard your location, financial moves, and inner circle fiercely.", concept: "Limit public data exposure, location tagging, and personal life oversharing online." },
        { title: "Eliminating Performative Social Media Broadcasting", quote: "Live your life for yourself, not for a digital audience.", concept: "Stop posting daily activities, meals, or workouts for internet validation." },
        { title: "The Graceful No: Protecting Your Daily Schedule", quote: "Every 'Yes' to someone else is a 'No' to your own priorities.", concept: "Decline low-value social invitations with polite, unhurried brevity." },
        { title: "Deep Work Protocols: 2 Hours of Uninterrupted Focus", quote: "Single-tasking builds compounding career moats.", concept: "Block 2 hours daily with phone on airplane mode for intense problem solving." },
        { title: "Audience Segregation (Goffman): Protecting Personal Sanctuary", quote: "Keep professional performance separate from private family life.", concept: "Goffman's audience segregation prevents social roles from bleeding into home sanctuary." },
        { title: "Escaping the Urgency Trap of Instant Messaging", quote: "Other people's emergencies do not dictate your daily schedule.", concept: "Train colleagues and clients that you work on deep blocks, not reactive chat threads." },
        { title: "Quiet Execution: Moving in Silence Until Results Arrive", quote: "Work hard in silence; let your success make the noise.", concept: "Keep project plans private until completed and launched." },
        { title: "Time Audit: Eliminating Low-Value Social Obligations", quote: "Audit your calendar weekly; cut dead weight engagements.", concept: "Eliminate events attended purely out of guilt or obligation." },
        { title: "Crafting Back-Stage Sanctuaries for Physical Recovery", quote: "Design your home as a peaceful sanctuary free from work stress.", concept: "Create back-stage areas where you can shed performance armor completely." },
        { title: "The 24-Hour Digital Fast & Mental De-cluttering", quote: "Disconnect once a week to reset your central nervous system.", concept: "Turn off screens for 24 continuous hours on weekends to restore mental clarity." },
        { title: "Boundaries Against Emotional Parasites & Energy Drains", quote: "Protect your peace from chronic complainers and gossips.", concept: "Limit interactions with individuals who drain your energy with constant drama." },
        { title: "Time Sovereignty: Treating Hours as Irreplaceable Capital", quote: "You can earn more money; you can never earn more time.", concept: "Treat time as your most precious non-renewable resource." },
        { title: "Guarding Your Morning Routine from News & Distractions", quote: "First 60 minutes belong to your mind, body, and goals.", concept: "No phone or email check for 60 minutes after waking." },
        { title: "The Art of Stealth Operations in Career & Business", quote: "Build secret advantages before competitors notice your moves.", concept: "Develop new skills or business lines quietly without premature announcements." },
        { title: "Restricting Public Access to Your Inner Circle", quote: "True relationships flourish away from public scrutiny.", concept: "Keep inner circle family and friends private from digital exposure." },
        { title: "Evening Shutdown Rituals for Deep Nervous System Reset", quote: "Close your workday deliberately at a fixed hour every evening.", concept: "Write tomorrow's top 3 tasks, shut your laptop, and mentally step off stage." },
        { title: "Filtering High-Noise Social Environments", quote: "Avoid chaotic, loud venues that demand shouting and excessive drinking.", concept: "Choose intimate, high-quality settings for social connection." },
        { title: "Protecting Family & Relationship Privacy", quote: "Sacred memories belong to the participants, not the public feed.", concept: "Keep intimate moments private to deepen authentic relational bonds." },
        { title: "The Inward Focus: Measuring Progress Against Yesterday", quote: "Compare yourself only to who you were yesterday.", concept: "Ignore external metrics; measure daily consistency against internal goals." },
        { title: "Managing Inbound Communication Channels Efficiently", quote: "Check email twice daily at 11am and 4pm.", concept: "Batching email processing prevents constant context switching." },
        { title: "Creating Boundaries Around Leisure & Recreation", quote: "Leisure should restore your spirit, not serve as status flexing.", concept: "Engage in hobbies for genuine joy, craft, and physical health." },
        { title: "The Psychological Power of Unscheduled Empty Time", quote: "Leave 1 hour open daily for spontaneous thinking and rest.", concept: "Over-scheduled calendars crush creativity. Protect blank space." },
        { title: "Resisting Social Pressure for Constant Availability", quote: "You are not obligated to answer every ping instantly.", concept: "Set expectations that quality work takes unhurried time." },
        { title: "Selective Information Consumption: Curating Input", quote: "Curate your intellectual diet with the same care as your physical food.", concept: "Read timeless books and research over clickbait news." },
        { title: "Maintaining Dignity in Public Digital Footprints", quote: "Never engage in public arguments or flame wars online.", concept: "Maintain high dignity across all public digital comments and posts." },
        { title: "Strategic Solitude for High-Level Decision Making", quote: "Solitude is where clarity resides; seek quiet places.", concept: "Spend 30 minutes in silent contemplation before major strategic decisions." },
        { title: "Protecting Intellectual Property & Ideas", quote: "Register and protect your original creations before sharing widely.", concept: "Safeguard business frameworks, patent ideas, and creative works." },
        { title: "Month 4 Mastery: Strategic Inaccessibility & Time Sovereignty", quote: "You own your time, privacy, and personal sanctuary.", concept: "Celebrate 120 days of mastering time sovereignty, digital privacy, and deep focus." }
      ]
    },
    {
      month: 5,
      pillar: "Veblen & Bourdieu: Authentic Style & Expression",
      author: "Thorstein Veblen & Pierre Bourdieu",
      pdf: "The Theroy of the Leisure Class.pdf / Sociology and Consumption Thought Paper.pdf",
      topics: [
        { title: "Pecuniary Canons of Taste vs. True Aesthetic Beauty", quote: "True beauty is not expensiveness; true beauty is harmony of drape, fit, and posture.", concept: "Veblen's Chapter 6 critiques confusing costliness with genuine beauty. True style relies on fit, natural drape, and unbranding." },
        { title: "Complete Eradication of Loud Branding Across Wardrobe", quote: "If a brand advertises across your chest, you pay to be their billboard.", concept: "Remove visible logos, branded hardware, and monogrammed patterns from all clothing." },
        { title: "The 12-Piece Quiet Luxury Capsule Foundation", quote: "12 high-quality pieces generate 50 versatile, timeless outfits.", concept: "Curate a tight rotation of double-breasted overcoats, mocknecks, wool trousers, and loafers." },
        { title: "Master Tailoring: Shoulder Alignment & Sleeve Break", quote: "Off-the-rack fits no one; a master tailor fits you perfectly.", concept: "Adjust sleeve lengths to show 0.5 inches of shirt cuff; align shoulder seams exactly." },
        { title: "Tactile Richness: Cashmere, Worsted Wool, & Raw Silk", quote: "Prioritize natural, heavyweight textiles over synthetic polyesters.", concept: "Natural fibers drape cleanly, breathe naturally, and age gracefully." },
        { title: "Monochromatic & Tonal Color Palette Restraint", quote: "Obsidian black, charcoal, navy, oat, and espresso create effortless harmony.", concept: "Stick to a disciplined 4-color palette for effortless outfit mixing." },
        { title: "Footwear Quality: Goodyear-Welted Leather & Suede", quote: "Footwear reveals a person's attention to detail faster than any jacket.", concept: "Invest in full-grain leather loafers and Chelsea boots that can be resoled for decades." },
        { title: "Horology Curation: Unbranded & Heirloom Timepieces", quote: "Wear a watch for craftsmanship and story, not brand flex.", concept: "Choose unbranded rectangular tank watches or vintage heirlooms over oversized gold sports watches." },
        { title: "Hardware & Accessories: Matte Finishes Over Shiny Gold", quote: "Brushed nickel, matte silver, and dark horn buttons signal quiet refinement.", concept: "Avoid flashy gold belt buckles or gaudy jewelry; opt for understated hardware." },
        { title: "Personal Grooming Standards: Haircut Fade & Skin Care", quote: "Pristine grooming elevates even the simplest t-shirt and jeans.", concept: "Maintain crisp hair lines, hydrated skin, and clean nails daily." },
        { title: "The Architecture of Outerwear: Double-Breasted Overcoats", quote: "A structured overcoat creates instant authority and sharp visual lines.", concept: "Invest in a 14oz charcoal cashmere overcoat cut to knee length." },
        { title: "Fabric Weight: 14oz Heavyweight Drape Over Thin Synthetic", quote: "Heavyweight fabrics drop straight without fabric bunching or static cling.", concept: "Choose dense wools and heavy cottons for structured silhouettes." },
        { title: "Cultural Sovereignty & Heritage Patterns with Dignity", quote: "Celebrate cultural heritage prints with bespoke tailoring precision.", concept: "Wear traditional patterns with pride, framed by structured outerwear." },
        { title: "Closet Audit: Purging Loud Branding & Poor Fits", quote: "Donate garments with loud logos or ill-fitting shoulders.", concept: "Clear your wardrobe of clutter so only high-distinction items remain." },
        { title: "Dressing for High-Stakes Boardrooms & Executive Events", quote: "Dark navy double-breasted suits with crisp white shirts command respect.", concept: "Adhere to high-level sartorial standards for executive presentations." },
        { title: "Refined Casual Wear: Minimalist Knitwear & Raw Denim", quote: "Elevated casual style pairs alpaca crewnecks with dark selvedge denim.", concept: "Casual wear should be as well-fitted and quiet as formal tailoring." },
        { title: "Maintenance Protocol: Cedar Hangers & Shoe Trees", quote: "Care for your garments so they last a lifetime.", concept: "Use wooden shoe trees to maintain leather shape and cedar hangers for wool care." },
        { title: "Trouser Hem Precision: Clean Break Without Bunching", quote: "Trouser hems should touch the shoe top with zero fabric pooling.", concept: "Shorten trousers for a precise, continuous vertical line." },
        { title: "Soft Tailoring: Unstructured Jackets for Natural Drape", quote: "Unstructured shoulders offer relaxed elegance for summer and travel.", concept: "Choose soft Italian shoulder construction for effortless movement." },
        { title: "Tactile Texture Layering: Knitwear Over Woven Linen", quote: "Combine matte textures for visual depth without loud colors.", concept: "Pair suede jackets with merino turtlenecks for tactile richness." },
        { title: "The Pocket Square & Lapel Details: Subtle Harmony", quote: "TV-fold silk pocket squares add quiet softening to structured lapels.", concept: "Fold silk or linen pocket squares cleanly without flamboyant puffing." },
        { title: "Luggage & Travel Gear: Full-Grain Leather Sovereignty", quote: "Replace nylon duffels with dark mahogany leather weekenders.", concept: "Travel gear should reflect the same quiet dignity as your wardrobe." },
        { title: "The Signature Fragrance: Discreet Scent Registration", quote: "Scent should be discovered upon a hug, never announced across a room.", concept: "Apply 2 subtle sprays of woody, amber, or vetiver notes." },
        { title: "Dressing for Climate Comfort Without Sacrificing Distinction", quote: "Heavy linen and open-weave tropical wools handle heat with elegance.", concept: "Choose breathable natural fibers for summer elegance." },
        { title: "Eyewear Curation: Matte Acetate Without Logo Plating", quote: "Choose classic frame shapes with zero visible logo arm stamps.", concept: "Opt for matte black or tortoise acetate frames tailored to your face shape." },
        { title: "Auditing Garment Care: Professional Dry Cleaning & Ironing", quote: "Steam garments to preserve wool fibers; avoid over-dry cleaning.", concept: "Use garment steamers daily to remove wrinkles without harsh chemicals." },
        { title: "Uniform Dressing: Reducing Daily Cognitive Fatigue", quote: "Standardize your daily core look to save mental bandwidth for strategy.", concept: "Develop a signature go-to daily combination for effortless mornings." },
        { title: "Developing Trained Perception for Exceptional Craftsmanship", quote: "Learn hand-stitching, horn button quality, and full-canvassed suit construction.", concept: "Understand how quality clothing is constructed so you can judge value accurately." },
        { title: "Carrying Vintage & Inherited Pieces with Authentic Pride", quote: "Inherited timepieces or jewelry carry multi-generational soul.", concept: "Wear family heirlooms with quiet pride and authentic care." },
        { title: "Month 5 Mastery: Sartorial Unbranding & Distinction", quote: "Your wardrobe reflects absolute understated distinction.", concept: "Celebrate 150 days of mastering quiet luxury, unbranding, and bespoke tailoring." }
      ]
    },
    {
      month: 6,
      pillar: "Shipler & Veblen: High-Stakes Composure & Legacy",
      author: "David K. Shipler & Thorstein Veblen",
      pdf: "the-working-poor.pdf / The Theroy of the Leisure Class.pdf",
      topics: [
        { title: "Fixing Yourself & Establishing a Hierarchy of Values", quote: "Before you attempt to order the world, establish absolute order in your personal habits, posture, and values.", concept: "Shipler's analysis of dignity and Veblen's Instinct of Workmanship emphasize character, internal values, and responsibility." },
        { title: "The Instinct of Workmanship: Quality Over Status Games", quote: "The natural impulse toward excellence for its own sake is true human dignity.", concept: "Veblen's Chapter 13 highlights how constructive craftsmanship transcends petty status flexing." },
        { title: "Non-Reactivity to Disrespect & Provocation", quote: "Non-reactivity is supreme strength; never let petty noise move your frequency.", concept: "Maintain cold, polite composure when encountering unrefined behavior." },
        { title: "Multi-Generational Legacy & Heritage Planning", quote: "Plant trees under whose shade you may never sit.", concept: "Build institutions, family trusts, and cultural legacies for generations to come." },
        { title: "Standing Firm in Principles Under Public Scrutiny", quote: "Conviction means holding standards when it costs you something.", concept: "Refuse to abandon core ethical principles for temporary political or social convenience." },
        { title: "Mentorship & Elevating the Next Generation", quote: "True distinction reaches down to pull others up.", concept: "Share knowledge, capital, and career guidance with promising young leaders." },
        { title: "Graceful Composure in Times of Personal Crisis", quote: "When chaos strikes, be the calm anchor for your family and team.", concept: "Maintain somatic stability, clear decision making, and faith during hardship." },
        { title: "Reclaiming Focus from Trivial Online Drama", quote: "Engaging in internet outcries cheapens your intellectual energy.", concept: "Ignore ephemeral online controversy; concentrate on high-impact long-term work." },
        { title: "Building Institutional Value vs Personal Vanity", quote: "Build systems that outlast your personal involvement.", concept: "Focus on creating robust organizations, documented processes, and strong teams." },
        { title: "Emotional Regulation & High-Stakes Negotiation Poise", quote: "The calmest mind in the negotiation room walks away with the best terms.", concept: "Regulate heart rate and speech tempo during tense contract discussions." },
        { title: "The Honor Code: Integrity in Unseen Decisions", quote: "Character is what you do when no one is watching.", concept: "Uphold your highest ethical standards in private business and personal choices." },
        { title: "Maintaining Perspective Across Economic Cycles", quote: "Prosperity and recession are seasonal; your character remains constant.", concept: "Do not let market booms inflate your ego or market downturns break your spirit." },
        { title: "Cultivating Magnanimity & Quiet Generosity", quote: "Help others without expecting public praise or reciprocity.", concept: "Practice anonymous acts of kindness and support for those in need." },
        { title: "Overcoming Betrayal & Maintaining High Standards", quote: "Never lower your standards because someone else failed theirs.", concept: "Process disappointment with dignity and keep your heart open to worthy allies." },
        { title: "The Daily Reflection Habit: Journaling Under Stress", quote: "Write through your thoughts daily to clear mental friction.", concept: "Maintain a private journal to track lessons, emotions, and strategic priorities." },
        { title: "Stewardship of Family Assets & Cultural Traditions", quote: "Preserve family history, stories, and cultural heritage proudly.", concept: "Document family history, record oral traditions, and maintain family heirlooms." },
        { title: "Developing Unshakeable Conviction in Core Beliefs", quote: "Know what you stand for so you never fall for cheap trends.", concept: "Write your personal constitution: 5 non-negotiable principles for living." },
        { title: "Leaving Every Room & Environment Better Than Found", quote: "Bring order, beauty, and calm wherever you go.", concept: "Improve the physical, emotional, and strategic quality of your surroundings." },
        { title: "Reclaiming Silence: Meditation & Physical Calm", quote: "20 minutes of daily silence restores your soul.", concept: "Practice sitting in complete stillness every morning before starting work." },
        { title: "Resisting Moral Compromise for Short-Term Gain", quote: "No profit is worth losing your self-respect.", concept: "Walk away from deals that require deceptive practices or compromised integrity." },
        { title: "The Sovereign Mind: Immunity to Hype & Mass Hysteria", quote: "Think independently when the crowd panics.", concept: "Apply cold sociological analysis to mass trends before making major choices." },
        { title: "Fostering Genuine Brotherhood & High-Character Networks", quote: "Surround yourself with individuals of unyielding integrity.", concept: "Curate an inner circle of high-character peers who inspire your growth." },
        { title: "Mastering Emotional Recovery After Setbacks", quote: "Failure is data; analyze, adjust, and resume execution.", concept: "Treat failures as valuable research rather than personal identity flaws." },
        { title: "The Legacy Audit: What Will Remain When You Are Gone?", quote: "Build a reputation for honor, wisdom, and quiet strength.", concept: "Audit your life choices against the legacy you want to leave behind." },
        { title: "Living by Internal Standards Rather than External Metrics", quote: "True success is living in total alignment with your values.", concept: "Measure victory by your adherence to internal standards, not public applause." },
        { title: "The Art of Graceful Succession & Delegating Authority", quote: "Empower others to lead and take ownership.", concept: "Train capable successors so your organization thrives indefinitely." },
        { title: "Continuous Self-Mastery: The Habit That Never Ends", quote: "Habitus is not a destination; habitus is your lifelong way of being.", concept: "Maintain your daily posture, quiet speech, asset discipline, and unbranding for life." },
        { title: "Integrating Posture, Speech, Capital, & Style into One Aura", quote: "Your presence, voice, dress, and character speak in complete harmony.", concept: "Align all 5 dimensions into a unified, authentic aura of quiet distinction." },
        { title: "The Final Reflection: Reviewing 6 Months of Transformation", quote: "Look back at Day 1; honor the distance you have traveled.", concept: "Review your journal entries from Day 1 to Day 180 to celebrate your evolution." },
        { title: "Month 6 Mastery & Graduation: The Sovereign Habitus Achieved", quote: "You have mastered the habit of wealth, baseline security, and quiet distinction.", concept: "Graduate from the 180-Day HABITUS Journey with permanent sovereignty." }
      ]
    }
  ];

  const fullList = [];
  let dayCounter = 1;

  monthData.forEach(m => {
    m.topics.forEach((t) => {
      const dayNum = dayCounter++;
      const dayFormatted = dayNum < 10 ? `Day 0${dayNum}` : `Day ${dayNum}`;
      fullList.push({
        id: dayNum,
        day: dayNum,
        month: m.month,
        dayTag: dayFormatted,
        pillar: m.pillar,
        title: t.title,
        quote: t.quote,
        readTime: "5 min deep read",
        concept: t.concept,
        takeaways: [
          "Maintain unshakeable physical posture and drop shoulders 1 inch.",
          "Pause 3 seconds before responding to questions or social noise.",
          "Ground decisions in long-term asset equity and personal dignity."
        ],
        challenge: {
          action: `${t.title} Practice`,
          description: `Apply the core insight of ${dayFormatted} in your interactions today: ${t.quote}`
        },
        reflectionPrompt: `How does practicing ${t.title} deepen your baseline security and internal dignity?`,
        resources: {
          book: { title: `${m.author}: Master Class Text`, author: m.author, excerpt: `Referenced in ${m.pdf}` },
          website: { title: "Habitus Sociological Literature Codex", url: "#sociological-codex" },
          video: { title: "Sociological & Distinction Masterclass", source: "HABITUS Library" }
        },
        socialCaption: `"${t.quote}" — ${dayFormatted} of HABITUS Journey. #SelfMastery #SociologicalDistinction`
      });
    });
  });

  return fullList;
}

const HABITUS_LESSONS = generate180HabitusLessons();

/* =========================================================
   SOCIOLOGICAL CODEX & LITERATURE LIBRARY (FROM 9 LITERATURE WORKS)
   ========================================================= */
const SOCIOLOGICAL_CODEX = [
  {
    id: "carnegie-influence",
    authorKey: "carnegie",
    authorName: "Dale Carnegie",
    bookTitle: "How to Win Friends and Influence People (1936)",
    pdfFilename: "How-To-Win-Friends-And-Influence-People.pdf",
    conceptTitle: "Interpersonal Frame Control, Eager Want Creation, & Genuine Empathy",
    overview: "Dale Carnegie's classic masterwork establishes that social distinction and influence rely on genuine interest in others, active listening, preserving human dignity, avoiding defensive criticism, and creating eager wants in others without triggering resentment.",
    canonicalQuote: "You can make more friends in two months by becoming interested in other people than you can in two years by trying to get other people interested in you.",
    application: "Listen 80% of the time, remember names with care, talk in terms of the other person's interests, and give sincere appreciation without flat sycophancy or defensive argument traps."
  },
  {
    id: "rohn-wealth-happiness",
    authorKey: "rohn",
    authorName: "Jim Rohn",
    bookTitle: "7 Strategies for Wealth & Happiness",
    pdfFilename: "7 Strategies for Wealth & Happiness (Jim Rohn).pdf",
    conceptTitle: "Goal Architecture, Capital Allocation, & Continuous Self-Development",
    overview: "Jim Rohn's foundational philosophy outlines that wealth and happiness are not accidental; they are the result of practicing simple daily disciplines over time. Financial independence requires strict capital allocation, clear goal setting, and continuous personal growth.",
    canonicalQuote: "Formal education will make you a living; self-education will make you a fortune. Work harder on yourself than you do on your job.",
    application: "Establish an unshakeable 10-year goal framework, allocate capital into asset growth before lifestyle spending, and dedicate 30 minutes daily to reading timeless books."
  },
  {
    id: "rohn-life-puzzle",
    authorKey: "rohn",
    authorName: "Jim Rohn",
    bookTitle: "The Five Major Pieces to the Life Puzzle",
    pdfFilename: "The Five Major Pieces to the Life Puzzle (Jim Rohn).pdf",
    conceptTitle: "Philosophy, Attitude, Activity, Results, & Lifestyle",
    overview: "Rohn breaks human achievement into 5 interconnected pieces: personal philosophy sets sail direction, attitude determines desire, activity builds momentum, results measure progress, and lifestyle crafts true distinction.",
    canonicalQuote: "Failure is not a single cataclysmic event. Failure is a few errors in judgment, repeated every day. Success is a few simple disciplines, practiced every day.",
    application: "Refine your daily philosophy and attitude. Audit your daily habits to ensure errors in judgment are replaced with disciplined, high-value activities."
  },
  {
    id: "rohn-seasons-of-life",
    authorKey: "rohn",
    authorName: "Jim Rohn",
    bookTitle: "The Seasons of Life",
    pdfFilename: "The Seasons of Life (Jim Rohn).pdf",
    conceptTitle: "Navigating Opportunity (Spring), Labor (Summer), Harvest (Fall), & Adversity (Winter)",
    overview: "Rohn uses the 4 seasons as a framework for human life and economic cycles: plant aggressively in Spring, nourish crops through Summer labor, reap without apology in Fall, and maintain unshakeable resilience during Winter adversity.",
    canonicalQuote: "Learn how to handle the winter. It comes right after autumn. You cannot change the seasons, but you can change yourself.",
    application: "Do not complain about economic winters or temporary setbacks. Use winter periods to build internal strength, study literature, and prepare for the coming spring."
  },
  {
    id: "bourdieu-habitus",
    authorKey: "bourdieu",
    authorName: "Pierre Bourdieu",
    bookTitle: "Sociology and Consumption Thought Paper (Habitus & Capital)",
    pdfFilename: "Sociology and Consumption Thought Paper.pdf",
    conceptTitle: "Habitus, Embodied Cultural Capital, & Symbolic Distinction",
    overview: "Pierre Bourdieu defines 'habitus' as the deeply ingrained system of dispositions, bodily carriage, tastes, and cognitive structures acquired through lifelong cultural immersion. Taste is never neutral; it functions as a boundary mechanism defining social distance and cultural capital.",
    canonicalQuote: "Taste classifies, and it classifies the classifier. Social subjects, classified by their classifications, distinguish themselves by the distinctions they make, between the beautiful and the ugly, the distinguished and the vulgar.",
    application: "True distinction cannot be bought off a rack with sudden wealth; it is demonstrated in relaxed body carriage, unhurried speech cadence, and innate appreciation for understated texture and proportion."
  },
  {
    id: "veblen-leisure-class",
    authorKey: "veblen",
    authorName: "Thorstein Veblen",
    bookTitle: "The Theory of the Leisure Class (1899)",
    pdfFilename: "The Theroy of the Leisure Class.pdf",
    conceptTitle: "Pecuniary Emulation, Conspicuous Waste, & Unbranding",
    overview: "Veblen critiques 'pecuniary emulation'—the psychological urgency to display wealth to extract social esteem. Loud logos, excessive ornamentation, and wasteful expenditure serve as invidious status signals. Quiet luxury shuns loud logos in favor of unbranded, intrinsic material excellence.",
    canonicalQuote: "Conspicuous consumption of valuable goods is a means of reputability to the gentleman of leisure. He does not consume simply to satisfy physical wants, but to show pecuniary strength.",
    application: "Eradicate overt brand logos across your wardrobe. Let fabric weight (14oz worsted wool, double-faced cashmere) and tailoring precision communicate status exclusively to trained observers."
  },
  {
    id: "goffman-presentation-self",
    authorKey: "goffman",
    authorName: "Erving Goffman",
    bookTitle: "The Presentation of Self in Everyday Life (1956)",
    pdfFilename: "the-presentation-of-self-in-everyday-life.pdf",
    conceptTitle: "Dramaturgical Model, Front Stage Poise, & Audience Segregation",
    overview: "Goffman models human interaction as a theatrical performance. Individuals maintain 'front stage' impression management through costume, vocal pitch, and non-reactivity, while requiring 'back stage' sanctuaries to drop emotional armor and preserve energy.",
    canonicalQuote: "In their capacity as performers, individuals will be concerned with maintaining the impression that they are living up to the many standards by which they are judged.",
    application: "Master expressive control under pressure. Maintain a 3-second unhurried pause before speaking, keep your physical sanctuary strictly private, and prevent emotional leakage during high-stakes social interactions."
  },
  {
    id: "douglas-world-of-goods",
    authorKey: "douglas",
    authorName: "Mary Douglas & Baron Isherwood",
    bookTitle: "The World of Goods: Towards an Anthropology of Consumption (1979)",
    pdfFilename: "world-of-goods.pdf",
    conceptTitle: "Goods as Communications Media & Marking Services",
    overview: "Douglas & Isherwood demonstrate that material goods are not merely utility tools or status flexing; they are an information system used to make sense of the cultural stream. Consuming intentionally creates rituals that mark time, honor relationships, and structure memory.",
    canonicalQuote: "Goods are needed for making visible and stable the categories of culture. They are the visible part of the culture system, serving as marking services.",
    application: "Curate a tight 'consumption set' of 12 foundation garments and personal tools. Every object should serve a deliberate marking ritual rather than cluttering your mental space with mindless acquisition."
  },
  {
    id: "shipler-working-poor",
    authorKey: "shipler",
    authorName: "David K. Shipler",
    bookTitle: "The Working Poor: Invisible in America (2004)",
    pdfFilename: "the-working-poor.pdf",
    conceptTitle: "Symbolic Dignity, Economic Sovereignty, & Restraint Under Scarcity",
    overview: "Shipler analyzes how economic insecurity pushes individuals into defensive spending traps to project false prosperity. True sovereignty requires replacing panic-driven consumption with quiet fiscal discipline, self-respect, and unshakeable inner dignity.",
    canonicalQuote: "Dignity is not bestowed by external abundance; it is built through internal discipline, quiet integrity, and the refusal to let circumstances define one's self-worth.",
    application: "Build baseline financial security as a sacred mental habit. Reject loud, debt-fueled status flexes in favor of genuine asset accumulation and silent economic resilience."
  }
];

// SAMPLE OUTFITS & CAPSULE
// SAMPLE OUTFITS & CAPSULE (WOMENSWEAR & MENSWEAR PRESETS)
const SAMPLE_OUTFITS = [
  {
    id: "sample-1",
    title: "Tailored Obsidian Cashmere & Gold Horology (Men)",
    category: "Commanding Tailoring",
    authenticityScore: 98,
    fitDrapeScore: 96,
    presenceScore: 98,
    gender: "men",
    image: "assets/hero.jpg",
    tags: ["High Presence", "Bespoke Cut", "Personal Pride"],
    elevationRecommendations: [
      { step: 1, title: "Posture Alignment & Shoulder Drop", detail: "Align physical carriage with the structured shoulder line. Keep chest open and shoulders dropped for maximum authority." },
      { step: 2, title: "Statement Horology Integration", detail: "Pair with an authentic vintage watch or heirloom piece that holds personal meaning and story." },
      { step: 3, title: "Vocal Grounding", detail: "Match the commanding aesthetic with a calm, measured speaking tone and deliberate pauses." }
    ]
  },
  {
    id: "sample-2",
    title: "Monochromatic Camel Cashmere Wrap & Fluid Crepe Trousers (Women)",
    category: "Womenswear Quiet Luxury",
    authenticityScore: 99,
    fitDrapeScore: 97,
    presenceScore: 98,
    gender: "women",
    image: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["Fluid Elegance", "Unbranded Cashmere", "Commanding Grace"],
    elevationRecommendations: [
      { step: 1, title: "Fluid Drape & Shoulder Symmetry", detail: "Allow the unbranded double-faced coat to drop cleanly over high-waisted crepe trousers." },
      { step: 2, title: "Minimalist Leather Accessories", detail: "Anchor with a structured calfskin top-handle tote and pointed matte leather loafers." },
      { step: 3, title: "Unhurried Stride", detail: "Walk with a steady, relaxed stride that lets the coat movement convey effortless distinction." }
    ]
  },
  {
    id: "sample-3",
    title: "Minimalist Silk Charmeuse Blouse & Bespoke Tailored Blazer (Women)",
    category: "Executive Distinction",
    authenticityScore: 97,
    fitDrapeScore: 96,
    presenceScore: 96,
    gender: "women",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["Silk Texture", "Clean Lapels", "Unshakeable Poise"],
    elevationRecommendations: [
      { step: 1, title: "Collar & Lapel Precision", detail: "Pair smooth silk charmeuse under sharp peak lapels for high-contrast textural elegance." },
      { step: 2, title: "Quiet Gold Jewelry", detail: "Opt for a single minimal gold signet ring or vintage rectangular tank watch." }
    ]
  },
  {
    id: "sample-4",
    title: "Bold Textured Jacquard & Rich Jewel Tones (Men)",
    category: "Maximalist Distinction",
    authenticityScore: 96,
    fitDrapeScore: 94,
    presenceScore: 97,
    gender: "men",
    image: "https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["Bold Expression", "Rich Texture", "Unapologetic Pride"],
    elevationRecommendations: [
      { step: 1, title: "Wear Bold Patterns with Absolute Conviction", detail: "Maximalist patterns require unshakeable posture. Never slouch or look uncertain." },
      { step: 2, title: "Tailoring Precision", detail: "Ensure sleeve length and waist taper are perfectly fitted." }
    ]
  },
  {
    id: "sample-5",
    title: "Elevated Minimalist Knitwear & Selvedge (Universal)",
    category: "Refined Casual",
    authenticityScore: 93,
    fitDrapeScore: 95,
    presenceScore: 94,
    gender: "universal",
    image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["Tactile Cashmere", "Casual Sovereignty", "Relaxed Poise"],
    elevationRecommendations: [
      { step: 1, title: "Subtle Grooming Details", detail: "Ensure skin hydration, hair line, and nail care are pristine to complement clean knitwear." },
      { step: 2, title: "Textile Contrast", detail: "Combine soft cashmere with structured raw denim or heavy wool trousers." }
    ]
  }
];

const CAPSULE_ESSENTIALS = [
  // WOMENSWEAR ESSENTIALS
  { id: "cw1", category: "Outerwear", name: "Bespoke Double-Faced Cashmere Wrap Coat", color: "Camel / Charcoal", rating: "Commanding", gender: "women" },
  { id: "cw2", category: "Outerwear", name: "Tailored Wool Crepe Peak-Lapel Blazer", color: "Obsidian Black", rating: "Executive", gender: "women" },
  { id: "cw3", category: "Shirts", name: "Heavyweight Silk Charmeuse Blouse", color: "Cream / Pure White", rating: "Essential", gender: "women" },
  { id: "cw4", category: "Knitwear", name: "Fine Merino Ribbed Turtleneck", color: "Deep Mahogany", rating: "Essential", gender: "women" },
  { id: "cw5", category: "Trousers", name: "High-Waisted Wide-Leg Wool Trousers", color: "Charcoal Gray", rating: "Essential", gender: "women" },
  { id: "cw6", category: "Trousers", name: "Hand-Finished Silk Pleated Midi Skirt", color: "Midnight Navy", rating: "Elevated", gender: "women" },
  { id: "cw7", category: "Footwear", name: "Matte Calfskin Pointed Penny Loafers", color: "Black Calfskin", rating: "Essential", gender: "women" },
  { id: "cw8", category: "Footwear", name: "Goodyear-Welted Riding Leather Boots", color: "Espresso Brown", rating: "Elevated", gender: "women" },
  { id: "cw9", category: "Accessories", name: "Minimalist Rectangular Tank Watch", color: "Gold / Black Leather", rating: "Signature", gender: "women" },
  { id: "cw10", category: "Accessories", name: "Structured Full-Grain Leather Top-Handle Tote", color: "Rich Cognac", rating: "Signature", gender: "women" },

  // MENSWEAR ESSENTIALS
  { id: "cm1", category: "Outerwear", name: "Bespoke Tailored Cashmere Overcoat", color: "Charcoal / Midnight", rating: "Commanding", gender: "men" },
  { id: "cm2", category: "Outerwear", name: "Bold Velvet or Textured Jacquard Blazer", color: "Jewel Tone / Emerald", rating: "Statement", gender: "men" },
  { id: "cm3", category: "Knitwear", name: "Heavyweight Merino Turtleneck", color: "Onyx Black", rating: "Essential", gender: "men" },
  { id: "cm4", category: "Knitwear", name: "Chunky Alpaca Crewneck", color: "Warm Oat / Caramel", rating: "Elevated", gender: "men" },
  { id: "cm5", category: "Shirts", name: "Custom Tailored Silk-Cotton Shirt", color: "Crisp Pure White", rating: "Essential", gender: "men" },
  { id: "cm6", category: "Shirts", name: "African Heritage Print / Patterned Shirt", color: "Rich Tonal Patterns", rating: "Signature", gender: "men" },
  { id: "cm7", category: "Trousers", name: "Pleated High-Waisted Wool Trousers", color: "Charcoal Gray", rating: "Essential", gender: "men" },
  { id: "cm8", category: "Trousers", name: "Heavy Weight Selvedge Jeans", color: "Deep Raw Indigo", rating: "Essential", gender: "men" },
  { id: "cm9", category: "Footwear", name: "Handcrafted Leather Penny Loafers", color: "Matte Black Calfskin", rating: "Essential", gender: "men" },
  { id: "cm10", category: "Footwear", name: "Goodyear-Welted Chelsea Boots", color: "Dark Espresso Suede", rating: "Elevated", gender: "men" },
  { id: "cm11", category: "Accessories", name: "Signature Heirloom Watch", color: "Gold / Leather Strap", rating: "Signature", gender: "men" },
  { id: "cm12", category: "Accessories", name: "Full-Grain Leather Weekender Bag", color: "Deep Mahogany", rating: "Signature", gender: "men" },

  // UNIVERSAL ACCESSORIES
  { id: "cu1", category: "Accessories", name: "Cashmere & Silk Fringe Scarf", color: "Burgundy / Neutral", rating: "Universal", gender: "universal" },
  { id: "cu2", category: "Accessories", name: "Unbranded Italian Leather Belt", color: "Matte Black", rating: "Universal", gender: "universal" }
];

// STATE MANAGEMENT
const state = {
  user: JSON.parse(localStorage.getItem('habitus_user') || 'null'),
  selectedMonth: 1,
  currentSocialLessonId: 1,
  progress: JSON.parse(localStorage.getItem('habitus_progress') || 'null') || {
    completedDays: [1],
    unlockedDay: 2,
    streak: 1,
    reflections: {},
    journalEntries: [
      {
        id: 101,
        date: "August 14, 2026",
        tag: "✨ Style & Fit Elevation",
        title: "Carrying Bold Jacquard & Gold Watch with Complete Conviction",
        body: "Today I wore my bespoke jewel-tone jacket with a classic gold watch. Kept my shoulders dropped and posture straight. Noticeable shift in how people met my gaze with respect."
      }
    ],
    selectedCapsule: ['cw1', 'cw3', 'cw5', 'cm1', 'cm3', 'cm7'],
    matrix: { deportment: 85, sartorial: 92, privacy: 88, speech: 80, literacy: 90 }
  }
};

function saveState() {
  if (state.user) {
    localStorage.setItem('habitus_user', JSON.stringify(state.user));
    if (state.user.email) {
      const userKey = 'habitus_user_' + btoa(state.user.email.toLowerCase()).replace(/=/g, '');
      localStorage.setItem(userKey, JSON.stringify(state.user));
      localStorage.setItem(userKey + '_progress', JSON.stringify(state.progress));
    }
  }
  localStorage.setItem('habitus_progress', JSON.stringify(state.progress));
}

document.addEventListener('DOMContentLoaded', () => {
  checkAuthAndRenderState();
  initAuthGateway();
  initAccountSettingsPage();
  initTabs();
  initCodex();
  initScanner();
  renderPresets();
  initCleanupChecklist();
  initCapsuleFilterBar();
  renderCapsule();
  initMatrixRadar();
  initJournalModal();
  initExpandedLessonModal();
  initDedicatedJournalView();
  initSocialCuration();
});

/* ----------------------------------------------------
   AUTHENTICATION & SCREEN GATEWAY LOGIC
---------------------------------------------------- */
function checkAuthAndRenderState() {
  const gatewayScreen = document.getElementById('auth-gateway-screen');
  const mainAppScreen = document.getElementById('main-app-screen');
  const userProfileBadge = document.getElementById('user-profile-badge');
  const streakText = document.getElementById('streak-count');

  if (!state.user) {
    gatewayScreen.style.display = 'flex';
    mainAppScreen.style.display = 'none';
  } else {
    gatewayScreen.style.display = 'none';
    mainAppScreen.style.display = 'block';

    const prefSymbol = state.user.genderPreference === 'women' ? '💃' : (state.user.genderPreference === 'men' ? '🕺' : '⚙️');
    userProfileBadge.innerHTML = `<span>${prefSymbol} ${state.user.name}</span> <span style="font-size: 0.72rem; color: var(--accent-gold); margin-left: 6px;">(Account Settings)</span>`;
    streakText.textContent = `Day ${state.progress.completedDays.length} of 180 • ${state.progress.completedDays.length}-Day Streak`;

    renderMonthPhaseBar();
    renderLessons();
    renderJournalEntries();
    renderCodex();
    populateSocialLessonSelect();
    renderCapsule();
  }
}

function initAuthGateway() {
  const btnTabSignup = document.getElementById('tab-btn-signup');
  const btnTabLogin = document.getElementById('tab-btn-login');
  const formSignup = document.getElementById('form-signup-block');
  const formLogin = document.getElementById('form-login-block');
  const btnSubmitSignup = document.getElementById('btn-gateway-signup');
  const btnSubmitLogin = document.getElementById('btn-gateway-login');

  btnTabSignup?.addEventListener('click', () => {
    btnTabSignup.classList.add('active');
    btnTabLogin.classList.remove('active');
    formSignup.style.display = 'block';
    formLogin.style.display = 'none';
  });

  btnTabLogin?.addEventListener('click', () => {
    btnTabLogin.classList.add('active');
    btnTabSignup.classList.remove('active');
    formLogin.style.display = 'block';
    formSignup.style.display = 'none';
  });

  btnSubmitSignup?.addEventListener('click', () => {
    const nameInput = document.getElementById('gateway-signup-name').value.trim();
    const emailInput = document.getElementById('gateway-signup-email').value.trim();
    const name = nameInput || 'Member';
    const email = emailInput || 'member@example.com';

    state.user = { 
      name, 
      email, 
      genderPreference: 'universal',
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    saveState();
    checkAuthAndRenderState();
  });

  btnSubmitLogin?.addEventListener('click', () => {
    const email = document.getElementById('gateway-login-email').value.trim();
    if (email) {
      const userKey = 'habitus_user_' + btoa(email.toLowerCase()).replace(/=/g, '');
      const savedUser = localStorage.getItem(userKey);
      const savedProgress = localStorage.getItem(userKey + '_progress');

      if (savedUser) {
        state.user = JSON.parse(savedUser);
        if (savedProgress) state.progress = JSON.parse(savedProgress);
      } else {
        const namePart = email.split('@')[0];
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        state.user = { 
          name: formattedName, 
          email, 
          genderPreference: 'universal',
          joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        };
      }

      saveState();
      checkAuthAndRenderState();
    } else {
      alert("Please enter your registered email address to sign in.");
    }
  });
}

function handleSignOut() {
  state.user = null;
  localStorage.removeItem('habitus_user');
  checkAuthAndRenderState();
}

function renderAccountSettingsPage() {
  if (!state.user) return;

  const nameInput = document.getElementById('page-account-name');
  const emailInput = document.getElementById('page-account-email');
  const passInput = document.getElementById('page-account-pass');
  if (nameInput) nameInput.value = state.user.name || '';
  if (emailInput) emailInput.value = state.user.email || '';
  if (passInput) passInput.value = '';

  const pref = state.user.genderPreference || 'universal';
  document.querySelectorAll('.page-gender-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.gender === pref);
  });

  const completedCount = state.progress.completedDays ? state.progress.completedDays.length : 0;
  const daysEl = document.getElementById('page-stat-days');
  const streakEl = document.getElementById('page-stat-streak');
  const joinedEl = document.getElementById('page-stat-joined');
  if (daysEl) daysEl.textContent = `${completedCount} / 180 Days`;
  if (streakEl) streakEl.textContent = `${completedCount} Day Streak`;
  if (joinedEl) joinedEl.textContent = state.user.joinedDate || 'Recently';
}

function initAccountSettingsPage() {
  document.querySelectorAll('.page-gender-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.page-gender-btn').forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
    });
  });

  document.getElementById('btn-page-save-account')?.addEventListener('click', () => {
    const name = document.getElementById('page-account-name').value.trim() || state.user?.name || 'Member';
    const email = document.getElementById('page-account-email').value.trim() || state.user?.email || 'member@example.com';
    const pass = document.getElementById('page-account-pass').value.trim();

    const activeBtn = document.querySelector('.page-gender-btn.active');
    const genderPreference = activeBtn ? activeBtn.dataset.gender : 'universal';

    state.user = {
      ...state.user,
      name,
      email,
      genderPreference,
      ...(pass ? { pass } : {})
    };

    saveState();
    checkAuthAndRenderState();
    
    if (genderPreference === 'women' || genderPreference === 'men') {
      activeCapsuleGenderFilter = genderPreference;
      const filterBar = document.getElementById('capsule-filter-bar');
      if (filterBar) {
        filterBar.querySelectorAll('.capsule-filter-pill').forEach(b => {
          b.classList.toggle('active', b.dataset.gender === genderPreference);
        });
      }
    }
    
    renderCapsule();
    alert('Account settings saved! Your name, email, password, and preferences have been updated.');
  });

  document.getElementById('btn-page-signout')?.addEventListener('click', () => {
    if (confirm("Are you sure you want to sign out? Your progress will remain saved on this device.")) {
      handleSignOut();
    }
  });

  // Delegated click handler to open Account Settings page view from profile badge or header button
  document.addEventListener('click', (e) => {
    if (e.target.closest('#user-profile-badge') || e.target.closest('#btn-open-account-settings')) {
      const accountTab = document.querySelector('.nav-tab[data-tab="account-settings"]');
      if (accountTab) accountTab.click();
    }
  });
}

/* ----------------------------------------------------
   TAB NAVIGATION
---------------------------------------------------- */
function initTabs() {
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetView = tab.dataset.tab;
      
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      document.querySelectorAll('.view-section').forEach(view => {
        view.classList.remove('active');
        if (view.id === targetView) {
          view.classList.add('active');
        }
      });

      if (targetView === 'account-settings') {
        renderAccountSettingsPage();
      }
      if (targetView === 'taste-matrix') {
        setTimeout(drawRadarChart, 50);
      }
      if (targetView === 'sociological-codex') {
        renderCodex();
      }
      if (targetView === 'reflective-journal') {
        renderJournalEntries();
      }
      if (targetView === 'social-curation') {
        populateSocialLessonSelect();
      }
    });
  });
}

/* ----------------------------------------------------
   SOCIOLOGICAL CODEX & LITERATURE LIBRARY LOGIC
---------------------------------------------------- */
let currentCodexAuthor = 'all';

function initCodex() {
  const filterPills = document.querySelectorAll('.codex-filter-pill');
  filterPills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      filterPills.forEach(p => p.classList.remove('active'));
      e.currentTarget.classList.add('active');
      currentCodexAuthor = e.currentTarget.dataset.author;
      renderCodex();
    });
  });
  renderCodex();
}

function renderCodex() {
  const grid = document.getElementById('codex-grid');
  if (!grid) return;

  const items = currentCodexAuthor === 'all' 
    ? SOCIOLOGICAL_CODEX 
    : SOCIOLOGICAL_CODEX.filter(item => item.authorKey === currentCodexAuthor);

  grid.innerHTML = items.map(item => `
    <div class="codex-card">
      <div class="codex-card-header">
        <span class="codex-author-badge">${item.authorName}</span>
        <span class="codex-pdf-badge">📄 ${item.pdfFilename}</span>
      </div>
      <h4 class="codex-book-title">${item.bookTitle}</h4>
      
      <div>
        <div class="codex-concept-title">${item.conceptTitle}</div>
        <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.5;">${item.overview}</p>
      </div>

      <div class="codex-quote-box">
        "${item.canonicalQuote}"
      </div>

      <div class="codex-application-box">
        <strong style="color: var(--accent-gold); display: block; margin-bottom: 4px;">⚡ Everyday Habitus Application:</strong>
        ${item.application}
      </div>
    </div>
  `).join('');
}

/* ----------------------------------------------------
   MONTH PHASE SELECTOR & COMPACT LESSON CARDS
---------------------------------------------------- */
function renderMonthPhaseBar() {
  const bar = document.getElementById('month-phase-bar');
  if (!bar) return;

  bar.innerHTML = HABITUS_PHASES.map(phase => {
    const isActive = state.selectedMonth === phase.month;
    return `
      <button class="btn ${isActive ? 'btn-gold' : 'btn-outline'}" 
              data-month="${phase.month}" 
              style="padding: 8px 16px; font-size: 0.82rem; white-space: nowrap; flex-shrink: 0;">
        ${phase.title.split(':')[0]} (${phase.range})
      </button>
    `;
  }).join('');

  bar.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      state.selectedMonth = parseInt(e.currentTarget.dataset.month);
      renderMonthPhaseBar();
      renderLessons();
    });
  });
}

function renderLessons() {
  const grid = document.getElementById('lessons-grid');
  if (!grid) return;

  const currentPhase = HABITUS_PHASES.find(p => p.month === state.selectedMonth) || HABITUS_PHASES[0];
  document.getElementById('phase-section-title').textContent = currentPhase.title;
  document.getElementById('phase-section-subtitle').textContent = `${currentPhase.focus} • Click any lesson title to expand the full essay & study resources`;
  
  const phaseLessons = HABITUS_LESSONS.filter(l => l.month === state.selectedMonth);

  document.getElementById('journey-progress-text').textContent = 
    `Progress: ${state.progress.completedDays.length} / 180 Days (${((state.progress.completedDays.length/180)*100).toFixed(1)}% Journey)`;

  grid.innerHTML = phaseLessons.map(lesson => {
    const isCompleted = state.progress.completedDays.includes(lesson.day);

    let statusBtnHtml = '';
    if (isCompleted) {
      statusBtnHtml = `<button class="btn btn-outline" style="padding: 6px 14px; font-size: 0.8rem; color: #4EFEAA; border-color: rgba(78,254,170,0.3);" disabled>✓ Marked Off</button>`;
    } else {
      statusBtnHtml = `<button class="btn btn-gold btn-open-expanded-modal" data-id="${lesson.id}" style="padding: 6px 14px; font-size: 0.8rem;">⚡ Read & Mark Off</button>`;
    }

    return `
      <div class="lesson-card ${isCompleted ? 'completed' : ''}">
        <div class="lesson-card-header">
          <span class="lesson-day">${lesson.dayTag} • Month ${lesson.month}</span>
          <span class="lesson-pillar-tag">${lesson.pillar}</span>
        </div>

        <button class="lesson-card-title-btn btn-open-expanded-modal" data-id="${lesson.id}">
          ${lesson.title}
        </button>

        <div class="lesson-card-quote">"${lesson.quote}"</div>

        <p class="lesson-card-preview-text">${lesson.concept}</p>

        <div class="lesson-card-read-more btn-open-expanded-modal" data-id="${lesson.id}">
          Read Deep Essay & Resources &rarr;
        </div>

        <div class="lesson-card-footer">
          <span class="read-time">${lesson.readTime}</span>
          ${statusBtnHtml}
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.btn-open-expanded-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const lessonId = parseInt(e.currentTarget.dataset.id);
      openExpandedLessonModal(lessonId);
    });
  });

  document.getElementById('btn-start-today-challenge')?.addEventListener('click', () => {
    openExpandedLessonModal(state.progress.unlockedDay);
  });

  document.getElementById('btn-open-journal')?.addEventListener('click', () => {
    document.querySelector('.nav-tab[data-tab="reflective-journal"]')?.click();
  });
}

/* ----------------------------------------------------
   EXPANDED LESSON MODAL LOGIC WITH EMBEDDED VIDEO MASTERCLASSES
---------------------------------------------------- */
function initExpandedLessonModal() {
  const modal = document.getElementById('modal-expanded-lesson');
  const btnClose = document.getElementById('btn-close-expanded');

  btnClose?.addEventListener('click', () => modal.classList.remove('active'));
}

function openExpandedLessonModal(lessonId) {
  if (!state.user) {
    checkAuthAndRenderState();
    return;
  }

  const lesson = HABITUS_LESSONS.find(l => l.id === lessonId) || HABITUS_LESSONS[0];
  const modal = document.getElementById('modal-expanded-lesson');
  const container = document.getElementById('expanded-lesson-content');

  const isCompleted = state.progress.completedDays.includes(lesson.day);

  let resourcesHtml = '';
  if (lesson.resources) {
    resourcesHtml = `
      <div style="background: rgba(197, 160, 89, 0.05); border: 1px solid var(--border-gold); border-radius: var(--radius-md); padding: 20px; margin: 24px 0;">
        <h5 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--accent-gold-bright); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
          <span>📚</span> Distinction Study Resources & Video Masterclass
        </h5>

        <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 12px; line-height: 1.5;">
          <strong style="color: var(--text-primary);">📖 Book Excerpt:</strong> "${lesson.resources.book.title}" by ${lesson.resources.book.author}
          <div style="font-style: italic; color: var(--text-muted); margin-top: 4px; padding-left: 10px; border-left: 2px solid var(--accent-gold);">"${lesson.resources.book.excerpt}"</div>
        </div>

        <div style="font-size: 0.9rem; margin-bottom: 10px;">
          <strong style="color: var(--text-primary);">🌐 Digital Essay:</strong> 
          <a href="${lesson.resources.website.url}" target="_blank" style="color: var(--accent-gold-bright); text-decoration: none; font-weight: 600;">${lesson.resources.website.title} &rarr;</a>
        </div>

        <div style="font-size: 0.9rem; margin-bottom: 14px;">
          <strong style="color: var(--text-primary);">🎥 Video Masterclass:</strong> 
          <a href="${lesson.resources.video.url || '#'}" target="_blank" style="color: var(--accent-gold-bright); text-decoration: none; font-weight: 600;">${lesson.resources.video.title} (${lesson.resources.video.source}) &rarr;</a>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
      <span style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.15em; color: var(--accent-gold); font-weight: 700;">${lesson.dayTag} • Month ${lesson.month}</span>
      <span style="background: rgba(255,255,255,0.05); border: 1px solid var(--border-subtle); padding: 4px 12px; border-radius: var(--radius-full); font-size: 0.78rem; color: var(--text-secondary);">${lesson.pillar}</span>
    </div>

    <h2 style="font-family: var(--font-serif); font-size: 2rem; color: var(--text-primary); line-height: 1.25; margin-bottom: 14px;">
      ${lesson.title}
    </h2>

    <div style="font-style: italic; color: var(--accent-gold-bright); font-size: 1.05rem; margin-bottom: 24px; padding-left: 14px; border-left: 3px solid var(--accent-gold);">
      "${lesson.quote}"
    </div>

    <div style="font-size: 1rem; color: var(--text-secondary); line-height: 1.7; margin-bottom: 24px; white-space: pre-line;">
      ${lesson.concept}
    </div>

    ${resourcesHtml}

    <div style="background: var(--bg-surface); padding: 20px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); margin-bottom: 28px;">
      <h5 style="font-weight: 700; font-size: 0.95rem; color: var(--accent-gold); margin-bottom: 6px;">⚡ Daily Habit Challenge: ${lesson.challenge.action}</h5>
      <p style="font-size: 0.9rem; color: var(--text-secondary);">${lesson.challenge.description}</p>
    </div>

    <div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;">
      <button class="btn btn-outline btn-open-social-from-modal" data-id="${lesson.id}" style="padding: 10px 18px; font-size: 0.88rem;">
        📱 Curate Social Media Card
      </button>
      
      ${isCompleted ? `
        <button class="btn btn-outline" style="color: #4EFEAA; border-color: rgba(78,254,170,0.3);" disabled>✓ Day ${lesson.day} Completed</button>
      ` : `
        <button class="btn btn-gold" id="btn-modal-mark-off" data-id="${lesson.id}">
          ✓ Complete & Mark Off Day ${lesson.day}
        </button>
      `}
    </div>
  `;

  document.getElementById('btn-modal-mark-off')?.addEventListener('click', () => {
    modal.classList.remove('active');
    openJournalModal(lesson.id);
  });

  container.querySelector('.btn-open-social-from-modal')?.addEventListener('click', () => {
    modal.classList.remove('active');
    document.querySelector('.nav-tab[data-tab="social-curation"]')?.click();
    setTimeout(() => {
      const select = document.getElementById('social-lesson-select');
      if (select) {
        select.value = lesson.id;
        select.dispatchEvent(new Event('change'));
      }
    }, 100);
  });

  modal.classList.add('active');
}

/* ----------------------------------------------------
   SOCIAL MEDIA CURATION & INSTAGRAM STORY SHARE LOGIC
---------------------------------------------------- */
function initSocialCuration() {
  const select = document.getElementById('social-lesson-select');
  const btnShareIg = document.getElementById('btn-share-instagram-story');
  const btnCopy = document.getElementById('btn-copy-social-caption');
  const btnDownload = document.getElementById('btn-download-story-card');
  const previewCard = document.getElementById('social-card-export');

  select?.addEventListener('change', (e) => {
    const lessonId = parseInt(e.target.value);
    state.currentSocialLessonId = lessonId;
    const lesson = HABITUS_LESSONS.find(l => l.id === lessonId) || HABITUS_LESSONS[0];
    updateSocialCardPreview(lesson);
  });

  previewCard?.addEventListener('click', () => {
    if (!state.user) {
      checkAuthAndRenderState();
      return;
    }
    const lessonId = state.currentSocialLessonId || 1;
    openExpandedLessonModal(lessonId);
  });

  btnShareIg?.addEventListener('click', () => {
    const lesson = HABITUS_LESSONS.find(l => l.id === state.currentSocialLessonId) || HABITUS_LESSONS[0];
    const baseUrl = window.location.href.split('#')[0];
    const shareTitle = `HABITUS — Unlock Day ${lesson.day}`;
    const shareText = `"${lesson.quote}"\n\nCreate your account to unlock Day ${lesson.day} on HABITUS: ${baseUrl}`;

    if (navigator.share) {
      navigator.share({
        title: shareTitle,
        text: shareText,
        url: baseUrl
      }).then(() => {
        btnShareIg.textContent = "✓ Story Link Sent to Instagram!";
        setTimeout(() => { btnShareIg.textContent = "📲 Share Direct to Instagram Story (Auth Gateway Link)"; }, 2500);
      }).catch(err => {
        console.log("Web Share cancelled or unsupported:", err);
      });
    } else {
      navigator.clipboard.writeText(shareText).then(() => {
        btnShareIg.textContent = "✓ Auth Gateway Link Copied!";
        setTimeout(() => { btnShareIg.textContent = "📲 Share Direct to Instagram Story (Auth Gateway Link)"; }, 2500);
      });
    }
  });

  btnCopy?.addEventListener('click', () => {
    const captionText = document.getElementById('social-caption-text').value;
    navigator.clipboard.writeText(captionText).then(() => {
      btnCopy.textContent = "✓ Caption Copied to Clipboard!";
      setTimeout(() => { btnCopy.textContent = "📋 Copy High-Status Caption Text"; }, 2500);
    });
  });

  btnDownload?.addEventListener('click', () => {
    btnDownload.textContent = "✓ Story Card Image Ready (Saved)";
    setTimeout(() => { btnDownload.textContent = "📸 Export 9:16 Story Card Image"; }, 2500);
  });
}

function populateSocialLessonSelect() {
  const select = document.getElementById('social-lesson-select');
  if (!select) return;

  const unlockedLessons = HABITUS_LESSONS.filter(l => l.day <= state.progress.unlockedDay);
  select.innerHTML = unlockedLessons.map(l => `
    <option value="${l.id}">Day ${l.day} • ${l.title}</option>
  `).join('');

  if (unlockedLessons.length > 0) {
    state.currentSocialLessonId = unlockedLessons[0].id;
    updateSocialCardPreview(unlockedLessons[0]);
  }
}

function updateSocialCardPreview(lesson) {
  document.getElementById('social-card-day').textContent = `${lesson.dayTag} • LESSON`;
  document.getElementById('social-card-pillar').textContent = lesson.pillar.toUpperCase();
  document.getElementById('social-card-title').textContent = lesson.title;
  document.getElementById('social-card-quote').textContent = `"${lesson.quote}"`;
  document.getElementById('social-card-user').textContent = `Curated by ${state.user ? state.user.name : 'Marcus Vance'}`;
  document.getElementById('social-card-app-link').textContent = `🔒 habitus.app • Sign Up to Access Day ${lesson.day}`;
  document.getElementById('social-caption-text').value = `${lesson.socialCaption}\n\nJoin HABITUS: ${window.location.href.split('#')[0]}`;
}

/* ----------------------------------------------------
   DEDICATED REACTIVE REFLECTIVE JOURNAL VIEW
---------------------------------------------------- */
function initDedicatedJournalView() {
  const btnSave = document.getElementById('btn-save-new-reflection');
  
  btnSave?.addEventListener('click', () => {
    const tag = document.getElementById('journal-tag-select').value;
    const title = document.getElementById('journal-entry-title').value.trim();
    const body = document.getElementById('journal-entry-body').value.trim();

    if (!title || !body) {
      alert("Please provide a title and write your thoughts for your journal entry.");
      return;
    }

    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      tag,
      title,
      body
    };

    if (!state.progress.journalEntries) state.progress.journalEntries = [];
    state.progress.journalEntries.unshift(newEntry);

    localStorage.setItem('habitus_progress', JSON.stringify(state.progress));

    document.getElementById('journal-entry-title').value = '';
    document.getElementById('journal-entry-body').value = '';

    renderJournalEntries();
  });
}

function renderJournalEntries() {
  const listContainer = document.getElementById('journal-entries-list');
  const countText = document.getElementById('journal-entry-count');
  if (!listContainer) return;

  const entries = state.progress.journalEntries || [];
  countText.textContent = `${entries.length} Private Entries`;

  if (entries.length === 0) {
    listContainer.innerHTML = `
      <div style="background: var(--bg-card); border: 1px dashed var(--border-subtle); padding: 32px; border-radius: var(--radius-md); text-align: center; color: var(--text-secondary);">
        <div style="font-size: 2rem; margin-bottom: 8px;">📓</div>
        <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 4px;">No Private Reflections Yet</div>
        <div style="font-size: 0.85rem;">Use the composer on the left to record your thoughts on posture, carriage, and elevating your look.</div>
      </div>
    `;
    return;
  }

  listContainer.innerHTML = entries.map(entry => `
    <div class="lesson-card" style="padding: 20px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <span style="font-size: 0.75rem; text-transform: uppercase; color: var(--accent-gold); font-weight: 600;">${entry.tag}</span>
        <span style="font-size: 0.8rem; color: var(--text-muted);">${entry.date}</span>
      </div>
      <h4 style="font-family: var(--font-serif); font-size: 1.3rem; color: var(--text-primary); margin-bottom: 8px;">${entry.title}</h4>
      <p style="color: var(--text-secondary); font-size: 0.92rem; white-space: pre-line;">${entry.body}</p>
    </div>
  `).join('');
}

function initJournalModal() {
  const modal = document.getElementById('modal-journal');
  const btnClose = document.getElementById('btn-close-journal');
  const btnCancel = document.getElementById('btn-cancel-journal');
  const btnSave = document.getElementById('btn-save-journal');

  const closeModal = () => modal.classList.remove('active');

  btnClose?.addEventListener('click', closeModal);
  btnCancel?.addEventListener('click', closeModal);

  btnSave?.addEventListener('click', () => {
    const lessonId = parseInt(modal.dataset.currentLessonId || '1');
    const lesson = HABITUS_LESSONS.find(l => l.id === lessonId) || HABITUS_LESSONS[0];
    const text = document.getElementById('journal-input').value.trim();

    if (!state.progress.completedDays.includes(lesson.day)) {
      state.progress.completedDays.push(lesson.day);
      state.progress.unlockedDay = Math.max(state.progress.unlockedDay, lesson.day + 1);
    }
    
    if (text) {
      state.progress.reflections[lesson.day] = text;
      if (!state.progress.journalEntries) state.progress.journalEntries = [];
      state.progress.journalEntries.unshift({
        id: Date.now(),
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        tag: `🧠 Day ${lesson.day} • ${lesson.pillar}`,
        title: lesson.title,
        body: text
      });
    }

    localStorage.setItem('habitus_progress', JSON.stringify(state.progress));
    checkAuthAndRenderState();
    closeModal();
  });
}

function openJournalModal(lessonId) {
  const lesson = HABITUS_LESSONS.find(l => l.id === lessonId) || HABITUS_LESSONS[0];
  const modal = document.getElementById('modal-journal');
  modal.dataset.currentLessonId = lesson.id;
  
  document.getElementById('journal-prompt-text').textContent = lesson.reflectionPrompt;
  document.getElementById('journal-input').value = state.progress.reflections[lesson.day] || '';
  
  modal.classList.add('active');
}

/* ----------------------------------------------------
   STYLE & CONFIDENCE EVALUATOR
---------------------------------------------------- */
function initScanner() {
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('file-input');
  const btnBrowse = document.getElementById('btn-browse-file');
  const btnSimCamera = document.getElementById('btn-sim-camera');

  btnBrowse?.addEventListener('click', () => fileInput.click());

  fileInput?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => processUploadedImage(ev.target.result);
      reader.readAsDataURL(file);
    }
  });

  btnSimCamera?.addEventListener('click', () => {
    processUploadedImage(SAMPLE_OUTFITS[0].image);
  });

  renderAnalysisResults(SAMPLE_OUTFITS[0]);
}

function processUploadedImage(imageSrc) {
  const dropZone = document.getElementById('drop-zone');
  dropZone.innerHTML = `
    <img src="${imageSrc}" class="preview-image" alt="Uploaded Outfit">
    <button class="btn btn-outline" style="margin-top: 16px;" onclick="location.reload()">Reset Photo</button>
  `;

  renderAnalysisResults({
    overallScore: 96,
    authenticityScore: 98,
    fitDrapeScore: 94,
    presenceScore: 96,
    elevationRecommendations: [
      { step: 1, title: "Posture Alignment & Shoulder Drop", detail: "Align physical carriage with the structured shoulder line. Keep chest open and shoulders dropped for maximum authority." },
      { step: 2, title: "Wear Statement Patterns with Conviction", detail: "Maximalist prints or bold colors demand unshakeable posture. Carry your choice with zero apology." },
      { step: 3, title: "Vocal Grounding", detail: "Match the commanding aesthetic with a calm, measured speaking tone and deliberate pauses." }
    ]
  });
}

function renderAnalysisResults(analysis) {
  document.getElementById('audit-score-num').textContent = analysis.overallScore || 96;
  document.getElementById('val-logo').textContent = `${analysis.authenticityScore || 98}% (Unapologetic Pride)`;
  document.getElementById('bar-logo').style.width = `${analysis.authenticityScore || 98}%`;

  document.getElementById('val-fabric').textContent = `${analysis.fitDrapeScore || 94}% (Bespoke Drape)`;
  document.getElementById('bar-fabric').style.width = `${analysis.fitDrapeScore || 94}%`;

  document.getElementById('val-silhouette').textContent = `${analysis.presenceScore || 96}% (Relaxed Symmetry)`;
  document.getElementById('bar-silhouette').style.width = `${analysis.presenceScore || 96}%`;

  const stepsContainer = document.getElementById('elevation-steps-list');
  if (stepsContainer) {
    stepsContainer.innerHTML = analysis.elevationRecommendations.map(step => `
      <div class="step-card">
        <div class="step-num">${step.step}</div>
        <div>
          <div class="step-title">${step.title}</div>
          <div class="step-detail">${step.detail}</div>
        </div>
      </div>
    `).join('');
  }
}

function renderPresets() {
  const grid = document.getElementById('presets-grid');
  if (!grid) return;

  grid.innerHTML = SAMPLE_OUTFITS.map(sample => `
    <div class="preset-card" data-id="${sample.id}">
      <img src="${sample.image}" class="preset-card-img" alt="${sample.title}">
      <div class="preset-card-body">
        <div style="font-size: 0.75rem; text-transform: uppercase; color: var(--accent-gold); margin-bottom: 4px;">${sample.category}</div>
        <h4 class="preset-card-title">${sample.title}</h4>
        <div class="preset-card-meta">
          <span>Authenticity: ${sample.authenticityScore}%</span>
          <span>Presence: ${sample.presenceScore}%</span>
        </div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.preset-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const id = e.currentTarget.dataset.id;
      const sample = SAMPLE_OUTFITS.find(s => s.id === id);
      if (sample) {
        processUploadedImage(sample.image);
        renderAnalysisResults(sample);
        window.scrollTo({ top: 300, behavior: 'smooth' });
      }
    });
  });
}

/* ----------------------------------------------------
   HABIT OF WEALTH AUDIT
---------------------------------------------------- */
function initCleanupChecklist() {
  const checkboxes = document.querySelectorAll('.clean-check');
  
  const updateProgress = () => {
    let score = 0;
    checkboxes.forEach(cb => {
      if (cb.checked) {
        score += parseInt(cb.dataset.points || '15');
      }
    });
    const finalScore = Math.min(100, score);
    document.getElementById('cleanup-progress-num').textContent = `${finalScore}%`;
    document.getElementById('cleanup-progress-bar').style.width = `${finalScore}%`;
  };

  checkboxes.forEach(cb => cb.addEventListener('change', updateProgress));
  updateProgress();
}

/* ----------------------------------------------------
   SIGNATURE CURATOR
---------------------------------------------------- */
let activeCapsuleGenderFilter = 'all';

function initCapsuleFilterBar() {
  const filterBar = document.getElementById('capsule-filter-bar');
  if (!filterBar) return;

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.capsule-filter-pill');
    if (!btn) return;

    filterBar.querySelectorAll('.capsule-filter-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCapsuleGenderFilter = btn.dataset.gender || 'all';
    renderCapsule();
  });
}

function renderCapsule() {
  const grid = document.getElementById('capsule-grid');
  if (!grid) return;

  const filterGender = activeCapsuleGenderFilter;

  const filteredItems = CAPSULE_ESSENTIALS.filter(item => {
    if (filterGender === 'all') return true;
    return item.gender === filterGender || item.gender === 'universal';
  });

  grid.innerHTML = filteredItems.map(item => {
    const isSelected = state.progress.selectedCapsule.includes(item.id);
    const genderBadge = item.gender === 'women' ? ' • 💃 Women' : (item.gender === 'men' ? ' • 🕺 Men' : '');

    return `
      <div class="capsule-item ${isSelected ? 'selected' : ''}" data-id="${item.id}">
        <div>
          <div class="capsule-cat">${item.category} • ${item.rating}${genderBadge}</div>
          <h4 class="capsule-name">${item.name}</h4>
        </div>
        <div class="capsule-footer">
          <span>Palette: ${item.color}</span>
          <span style="color: var(--accent-gold); font-weight: 600;">${isSelected ? '✓ Selected' : '+ Add'}</span>
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.capsule-item').forEach(card => {
    card.addEventListener('click', (e) => {
      const id = e.currentTarget.dataset.id;
      if (state.progress.selectedCapsule.includes(id)) {
        state.progress.selectedCapsule = state.progress.selectedCapsule.filter(i => i !== id);
      } else {
        if (state.progress.selectedCapsule.length < 12) {
          state.progress.selectedCapsule.push(id);
        } else {
          alert('You have reached your 12-piece personal signature capsule limit.');
        }
      }
      localStorage.setItem('habitus_progress', JSON.stringify(state.progress));
      const countEl = document.getElementById('capsule-count-num');
      if (countEl) countEl.textContent = state.progress.selectedCapsule.length;
      renderCapsule();
    });
  });
}

/* ----------------------------------------------------
   TASTE MATRIX RADAR CANVAS
---------------------------------------------------- */
function initMatrixRadar() {
  const sliders = document.querySelectorAll('.matrix-slider');
  sliders.forEach(slider => {
    slider.addEventListener('input', (e) => {
      const pillar = e.target.dataset.pillar;
      const val = parseInt(e.target.value);
      state.progress.matrix[pillar] = val;
      localStorage.setItem('habitus_progress', JSON.stringify(state.progress));
      document.getElementById(`val-${pillar}`).textContent = `${val} / 100`;
      drawRadarChart();
    });
  });
}

function drawRadarChart() {
  const canvas = document.getElementById('radarCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const radius = 110;

  ctx.clearRect(0, 0, w, h);

  const pillars = ['deportment', 'sartorial', 'privacy', 'speech', 'literacy'];
  const numPillars = pillars.length;

  for (let level = 1; level <= 5; level++) {
    const r = (radius / 5) * level;
    ctx.beginPath();
    for (let i = 0; i < numPillars; i++) {
      const angle = (Math.PI * 2 / numPillars) * i - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.stroke();
  }

  for (let i = 0; i < numPillars; i++) {
    const angle = (Math.PI * 2 / numPillars) * i - Math.PI / 2;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.stroke();
  }

  ctx.beginPath();
  pillars.forEach((p, i) => {
    const val = state.progress.matrix[p] || 50;
    const r = (radius * val) / 100;
    const angle = (Math.PI * 2 / numPillars) * i - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();

  ctx.fillStyle = 'rgba(197, 160, 89, 0.25)';
  ctx.fill();
  ctx.strokeStyle = '#E2BC72';
  ctx.lineWidth = 2;
  ctx.stroke();

  pillars.forEach((p, i) => {
    const val = state.progress.matrix[p] || 50;
    const r = (radius * val) / 100;
    const angle = (Math.PI * 2 / numPillars) * i - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);

    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#C5A059';
    ctx.fill();
    ctx.strokeStyle = '#070709';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Render Sociological Literature Apex Labels
  const pillarLabels = ['1. Bourdieu', '2. Veblen', '3. Goffman', '4. Douglas', '5. Shipler'];
  ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#C5A059';
  ctx.textAlign = 'center';

  for (let i = 0; i < numPillars; i++) {
    const angle = (Math.PI * 2 / numPillars) * i - Math.PI / 2;
    const lx = cx + (radius + 24) * Math.cos(angle);
    const ly = cy + (radius + 24) * Math.sin(angle) + 4;
    ctx.fillText(pillarLabels[i], lx, ly);
  }
}
