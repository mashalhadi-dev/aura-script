// ============================================================================
// AuraScript — AI Handwriting Personality Predictor
// Lightweight RAG Knowledge Base (Context-Stuffing — No Chunking/Vector DB)
// ============================================================================

export enum PersonalityType {
  THE_PERFECTIONIST = "The Perfectionist",
  THE_CREATIVE_DREAMER = "The Creative Dreamer",
  THE_EMPATHETIC_HEALER = "The Empathetic Healer",
  THE_CHARISMATIC_LEADER = "The Charismatic Leader",
  THE_ANALYTICAL_STRATEGIST = "The Analytical Strategist",
  THE_PASSIONATE_ROMANTIC = "The Passionate Romantic",
  THE_INDEPENDENT_SPIRIT = "The Independent Spirit",
  THE_DIPLOMATIC_PEACEMAKER = "The Diplomatic Peacemaker",
  THE_AMBITIOUS_TRAILBLAZER = "The Ambitious Trailblazer",
  THE_INTUITIVE_MYSTIC = "The Intuitive Mystic",
  THE_LOYAL_GUARDIAN = "The Loyal Guardian",
  THE_SPONTANEOUS_ADVENTURER = "The Spontaneous Adventurer",
  THE_DETAIL_ORIENTED_ARCHITECT = "The Detail-Oriented Architect",
  THE_EXPRESSIVE_STORYTELLER = "The Expressive Storyteller",
  THE_CALM_STOIC = "The Calm Stoic",
  THE_CURIOUS_INNOVATOR = "The Curious Innovator",
  THE_WARM_NURTURER = "The Warm Nurturer",
  THE_BOLD_REBEL = "The Bold Rebel",
  THE_HARMONIOUS_ARTIST = "The Harmonious Artist",
  THE_RESILIENT_OPTIMIST = "The Resilient Optimist",
}

export interface PersonalityProfile {
  type: PersonalityType;
  graphologyRules: {
    slant: string;
    letterSize: string;
    pressure: string;
    spacing: string;
    loops: string;
    baseline: string;
  };
  description: string;
  coreTraits: string[];
  strengths: string[];
  growthNote: string;
}

export const personalityProfiles: PersonalityProfile[] = [
  {
    type: PersonalityType.THE_PERFECTIONIST,
    graphologyRules: {
      slant: "Upright or very slight rightward slant — controlled, disciplined expression.",
      letterSize: "Small, uniform letters with meticulous consistency in height and width.",
      pressure: "Medium-to-heavy pressure — deliberate and focused pen strokes.",
      spacing: "Even, precise spacing between words and letters — structured mind.",
      loops: "Tight, closed loops on 'l', 'e', 'd' — selective, private, detail-focused.",
      baseline: "Perfectly straight baseline — exceptional self-discipline and control.",
    },
    description:
      "The Perfectionist embodies precision, order, and mastery. They hold themselves and their world to impeccable standards. Every action is intentional, every detail noticed. They are the architects of excellence, finding beauty in structure and meaning in refinement.",
    coreTraits: ["Meticulous", "Disciplined", "Reliable", "Principled", "Exacting"],
    strengths: [
      "Unmatched attention to detail — nothing escapes their eye",
      "Naturally organized and systematic in approach",
      "Deeply committed to quality and integrity",
      "Excellent at planning and executing complex tasks",
      "Others trust their judgment and thoroughness",
    ],
    growthNote:
      "Learning to embrace imperfection as beauty, not failure, will unlock creative freedom and deeper self-compassion. Your standards inspire others — let them also inspire gentleness toward yourself.",
  },
  {
    type: PersonalityType.THE_CREATIVE_DREAMER,
    graphologyRules: {
      slant: "Right-leaning slant — emotionally expressive, forward-thinking.",
      letterSize: "Large, flowing letters with artistic variation in size.",
      pressure: "Light-to-medium pressure — sensitive, imaginative energy in strokes.",
      spacing: "Wide, irregular spacing — free-thinking, non-conformist mind.",
      loops: "Large, open loops on 'y', 'g', 'f' — expansive imagination and emotional depth.",
      baseline: "Wavy, undulating baseline — creative rhythm, emotional expressiveness.",
    },
    description:
      "The Creative Dreamer lives in a world painted with possibility. Their mind dances between ideas, visions, and feelings, weaving narratives others can't yet see. They are visionaries who transform abstract emotion into tangible beauty.",
    coreTraits: ["Imaginative", "Visionary", "Emotionally rich", "Unconventional", "Inspired"],
    strengths: [
      "Extraordinary imagination that sees possibilities everywhere",
      "Natural ability to inspire and move others emotionally",
      "Artistic sensibility that transforms ordinary into extraordinary",
      "Intuitive understanding of aesthetics and beauty",
      "Courage to dream beyond conventional boundaries",
    ],
    growthNote:
      "Grounding your dreams with gentle structure will help manifest your visions into reality. The world needs your creativity — give it form, and watch magic unfold.",
  },
  {
    type: PersonalityType.THE_EMPATHETIC_HEALER,
    graphologyRules: {
      slant: "Right-leaning slant — deeply empathetic, emotionally attuned.",
      letterSize: "Medium-to-large rounded letters — warmth and approachability.",
      pressure: "Light pressure — gentle, sensitive, emotionally receptive nature.",
      spacing: "Moderate spacing — balanced between connection and personal reflection.",
      loops: "Rounded, full loops — emotional openness, compassion, receptivity.",
      baseline: "Slightly ascending baseline — optimistic, uplifting energy.",
    },
    description:
      "The Empathetic Healer is a soul who feels the world deeply. They carry an innate gift for understanding pain, joy, and everything in between. Their presence is a balm — soothing, non-judgmental, and profoundly compassionate.",
    coreTraits: ["Compassionate", "Intuitive", "Nurturing", "Selfless", "Emotionally intelligent"],
    strengths: [
      "Deep emotional intelligence that reads between the lines",
      "Natural ability to create safe, healing spaces for others",
      "Innate understanding of human suffering and resilience",
      "Gift for listening without judgment",
      "Transforms pain into wisdom and growth for those around them",
    ],
    growthNote:
      "Remember to heal yourself with the same tenderness you offer others. Setting loving boundaries isn't selfish — it's the foundation of sustainable compassion.",
  },
  {
    type: PersonalityType.THE_CHARISMATIC_LEADER,
    graphologyRules: {
      slant: "Strong rightward slant — bold, socially dominant, action-oriented.",
      letterSize: "Large letters — confidence, presence, desire to be seen and heard.",
      pressure: "Heavy pressure — strong willpower, determination, forcefulness.",
      spacing: "Moderate-to-wide spacing — big-picture thinker, strategic vision.",
      loops: "Wide upper loops on 'h', 'l' — ambitious ideas, grand vision.",
      baseline: "Ascending baseline — optimism, drive, natural momentum forward.",
    },
    description:
      "The Charismatic Leader commands rooms not through force, but through magnetic presence and conviction. They see the summit and inspire others to climb. Their energy is contagious, their vision compelling, and their commitment unwavering.",
    coreTraits: ["Charismatic", "Decisive", "Visionary", "Inspiring", "Bold"],
    strengths: [
      "Magnetic presence that naturally draws people in",
      "Exceptional ability to articulate and sell a vision",
      "Decisiveness under pressure — thrives in high-stakes moments",
      "Natural talent for motivating and empowering teams",
      "Courage to lead through uncertainty with confidence",
    ],
    growthNote:
      "True leadership includes vulnerability. Showing your human side doesn't diminish your strength — it deepens the loyalty and trust of those who follow you.",
  },
  {
    type: PersonalityType.THE_ANALYTICAL_STRATEGIST,
    graphologyRules: {
      slant: "Upright or slight leftward slant — logic-driven, emotionally reserved.",
      letterSize: "Small, angular letters — precision, analytical focus.",
      pressure: "Medium-to-heavy pressure — concentrated mental energy.",
      spacing: "Consistent, measured spacing — systematic, methodical thought process.",
      loops: "Narrow, angular loops — critical thinking, selectivity, intellectual rigor.",
      baseline: "Straight, level baseline — emotional stability, rational composure.",
    },
    description:
      "The Analytical Strategist is a master of logic and systems. They see patterns where others see chaos, and they build frameworks from first principles. Their mind is a precision instrument — sharp, focused, and endlessly curious about how things work.",
    coreTraits: ["Logical", "Strategic", "Observant", "Methodical", "Intellectual"],
    strengths: [
      "Exceptional pattern recognition and systems thinking",
      "Ability to remain calm and rational under complexity",
      "Natural problem-solver who breaks challenges into solvable parts",
      "Strategic foresight that anticipates outcomes before they unfold",
      "Intellectual depth that others rely on for clarity",
    ],
    growthNote:
      "Integrating emotional wisdom with your analytical brilliance will unlock a new dimension of insight. The heart often knows what the mind is still calculating.",
  },
  {
    type: PersonalityType.THE_PASSIONATE_ROMANTIC,
    graphologyRules: {
      slant: "Strong rightward slant — deeply emotional, heart-centered expression.",
      letterSize: "Medium-to-large letters with expressive flourishes and curves.",
      pressure: "Variable pressure — emotional intensity fluctuates with feeling.",
      spacing: "Close word spacing — desire for closeness, intimacy, connection.",
      loops: "Full, open lower loops on 'g', 'y' — rich emotional and sensual life.",
      baseline: "Wavy baseline — emotional depth, passionate highs and lows.",
    },
    description:
      "The Passionate Romantic loves with the intensity of a thousand suns. They experience life as a grand love story — full of meaning, beauty, and profound connection. Every moment is felt deeply, every relationship treasured as sacred.",
    coreTraits: ["Passionate", "Devoted", "Romantic", "Emotionally intense", "Expressive"],
    strengths: [
      "Capacity for deep, transformative love and connection",
      "Emotional courage to be vulnerable and authentic",
      "Natural ability to make others feel deeply valued",
      "Rich inner world that fuels creativity and expression",
      "Unwavering devotion and loyalty to those they love",
    ],
    growthNote:
      "Channel your passion into self-love as fiercely as you love others. Your heart's fire is your superpower — tend it with wisdom, and it will illuminate everything it touches.",
  },
  {
    type: PersonalityType.THE_INDEPENDENT_SPIRIT,
    graphologyRules: {
      slant: "Leftward slant — introspective, self-reliant, independent.",
      letterSize: "Small-to-medium letters — self-contained, private, autonomous.",
      pressure: "Medium pressure — steady inner resolve without need for external validation.",
      spacing: "Wide spacing between words — values personal freedom and mental space.",
      loops: "Small, tight loops — self-sufficient, doesn't easily share inner world.",
      baseline: "Straight baseline — emotional self-regulation, inner steadiness.",
    },
    description:
      "The Independent Spirit walks their own path with quiet confidence. They don't follow the crowd — they forge ahead, guided by their own compass. Their freedom is sacred, their individuality non-negotiable, and their self-reliance deeply admirable.",
    coreTraits: ["Self-reliant", "Introspective", "Non-conformist", "Private", "Resilient"],
    strengths: [
      "Remarkable self-sufficiency and inner strength",
      "Courage to walk an unconventional path without approval",
      "Deep self-awareness and emotional independence",
      "Natural resistance to groupthink and external pressure",
      "Ability to thrive in solitude and find wisdom within",
    ],
    growthNote:
      "Independence is a gift, but selective interdependence can multiply your strength. Letting trusted souls in doesn't weaken your spirit — it enriches it.",
  },
  {
    type: PersonalityType.THE_DIPLOMATIC_PEACEMAKER,
    graphologyRules: {
      slant: "Slight rightward slant — socially aware, considerate, harmony-seeking.",
      letterSize: "Medium, rounded letters — balance, approachability, openness.",
      pressure: "Light-to-medium pressure — gentle approach, non-confrontational.",
      spacing: "Even, balanced spacing — fairness, equilibrium in thought.",
      loops: "Rounded, balanced loops — emotional balance, desire for harmony.",
      baseline: "Steady, level baseline — calm temperament, emotional equilibrium.",
    },
    description:
      "The Diplomatic Peacemaker is the bridge between worlds. They see every side of a conflict, understand every perspective, and weave understanding where there was division. Their gift is making peace feel not like compromise, but like a higher resolution.",
    coreTraits: ["Diplomatic", "Fair-minded", "Patient", "Harmonious", "Tactful"],
    strengths: [
      "Exceptional ability to mediate and resolve conflicts",
      "Natural fairness that earns universal trust",
      "Emotional intelligence that reads room dynamics instantly",
      "Gift for finding common ground in opposing views",
      "Calming presence that de-escalates tension effortlessly",
    ],
    growthNote:
      "Your voice matters as much as anyone else's. Advocating for yourself with the same grace you offer others will bring the ultimate balance — inner peace.",
  },
  {
    type: PersonalityType.THE_AMBITIOUS_TRAILBLAZER,
    graphologyRules: {
      slant: "Strong rightward slant — driven, future-focused, goal-oriented.",
      letterSize: "Large letters with sharp, angular strokes — confidence, ambition.",
      pressure: "Heavy pressure — intense determination and willpower.",
      spacing: "Moderate spacing — focused but aware of surroundings.",
      loops: "Tall upper loops — lofty goals, high aspirations, visionary thinking.",
      baseline: "Strongly ascending baseline — unstoppable drive, relentless optimism.",
    },
    description:
      "The Ambitious Trailblazer doesn't walk paths — they carve them. With fire in their belly and a summit in their sights, they push past every boundary. Their ambition isn't selfish; it's a force that elevates everyone in their orbit.",
    coreTraits: ["Ambitious", "Fearless", "Goal-driven", "Energetic", "Trailblazing"],
    strengths: [
      "Relentless drive that turns visions into reality",
      "Natural ability to set and crush ambitious goals",
      "Courage to pioneer where others hesitate",
      "Infectious energy that motivates entire teams",
      "Resilience that transforms obstacles into stepping stones",
    ],
    growthNote:
      "Remember that rest isn't the enemy of ambition — it's the fuel. Celebrate your milestones as passionately as you pursue them, and the journey itself becomes the reward.",
  },
  {
    type: PersonalityType.THE_INTUITIVE_MYSTIC,
    graphologyRules: {
      slant: "Variable slant — fluid, adaptable, spiritually sensitive.",
      letterSize: "Medium letters with ethereal, flowing strokes — otherworldly quality.",
      pressure: "Light pressure — delicate, spiritually attuned, perceptive.",
      spacing: "Irregular, artistic spacing — non-linear, intuitive thought patterns.",
      loops: "Open, flowing loops — spiritual openness, psychic receptivity.",
      baseline: "Gently wavy baseline — intuitive flow, following inner guidance.",
    },
    description:
      "The Intuitive Mystic perceives dimensions others don't. They operate on a frequency of deep knowing — their intuition is their compass, and it rarely leads them astray. They sense truths before they surface and understand people at a soul level.",
    coreTraits: ["Intuitive", "Spiritual", "Perceptive", "Mysterious", "Wise"],
    strengths: [
      "Powerful intuition that borders on the prophetic",
      "Deep spiritual awareness and connection to meaning",
      "Ability to sense energy, intention, and hidden truths",
      "Natural gift for guiding others through inner wisdom",
      "Comfort with uncertainty and the unknown",
    ],
    growthNote:
      "Trust your inner knowing, but ground it with discernment. Your mystical gifts are most powerful when balanced with presence and practical wisdom.",
  },
  {
    type: PersonalityType.THE_LOYAL_GUARDIAN,
    graphologyRules: {
      slant: "Upright slant — stable, dependable, grounded.",
      letterSize: "Medium, consistent letters — reliability, steadfastness.",
      pressure: "Medium-to-heavy pressure — firm convictions, protective strength.",
      spacing: "Close-to-moderate spacing — values closeness and community.",
      loops: "Closed, firm loops — protective, loyal, guarded with trust.",
      baseline: "Straight, steady baseline — unwavering stability and commitment.",
    },
    description:
      "The Loyal Guardian is the bedrock others build their lives upon. Their word is iron, their loyalty unshakeable, and their protection fierce. They are the ones who show up — always, without question — and their devotion creates unbreakable bonds.",
    coreTraits: ["Loyal", "Protective", "Dependable", "Steadfast", "Trustworthy"],
    strengths: [
      "Unshakeable loyalty that creates lifelong bonds",
      "Natural protectiveness that makes others feel safe",
      "Rock-solid reliability — always follows through",
      "Deep sense of duty and honor",
      "Courage to stand firm when others waver",
    ],
    growthNote:
      "Your loyalty is a rare treasure. Remember that guarding yourself is just as noble as guarding others — you deserve the same fierce protection you give.",
  },
  {
    type: PersonalityType.THE_SPONTANEOUS_ADVENTURER,
    graphologyRules: {
      slant: "Right-leaning slant — outgoing, action-oriented, socially energized.",
      letterSize: "Large, expansive letters — bold, expressive, adventurous spirit.",
      pressure: "Variable pressure — energetic, spontaneous, dynamic.",
      spacing: "Wide, inconsistent spacing — free-spirited, resists structure.",
      loops: "Large, sweeping lower loops — restless energy, love of adventure.",
      baseline: "Ascending and variable baseline — enthusiasm, spontaneity, zest.",
    },
    description:
      "The Spontaneous Adventurer lives for the thrill of the unknown. Every day is a new chapter, every stranger a potential friend, every horizon an invitation. Their energy is electric, their spirit uncontainable, and their laughter infectious.",
    coreTraits: ["Spontaneous", "Adventurous", "Energetic", "Fun-loving", "Free-spirited"],
    strengths: [
      "Infectious enthusiasm that lights up every room",
      "Courage to leap into the unknown without hesitation",
      "Natural ability to find joy in any situation",
      "Adaptability that thrives in chaos and change",
      "Gift for bringing excitement and energy to others' lives",
    ],
    growthNote:
      "Your adventurous spirit is a gift to the world. Pausing to reflect between adventures will deepen your experiences and help you carry wisdom from each journey forward.",
  },
  {
    type: PersonalityType.THE_DETAIL_ORIENTED_ARCHITECT,
    graphologyRules: {
      slant: "Upright slant — controlled, structured, precise.",
      letterSize: "Small, precise letters — focus on details, thoroughness.",
      pressure: "Heavy pressure — determined, persistent, strong-willed.",
      spacing: "Tight, consistent spacing — methodical, structured thinking.",
      loops: "Angular, precise loops — engineering mindset, structural focus.",
      baseline: "Perfectly straight baseline — exceptional control and planning.",
    },
    description:
      "The Detail-Oriented Architect builds worlds from blueprints. They see the invisible framework beneath everything — systems, structures, processes — and perfect them. Their mind is a workshop of precision, and their creations are built to last.",
    coreTraits: ["Precise", "Structural", "Persistent", "Methodical", "Visionary builder"],
    strengths: [
      "Mastery of complex systems and structural thinking",
      "Ability to see both the forest and every individual tree",
      "Persistence that completes what others abandon",
      "Natural talent for building frameworks that endure",
      "Precision that ensures quality in every detail",
    ],
    growthNote:
      "Sometimes the most beautiful structures are those that allow for organic growth. Leave room for spontaneity in your blueprints — life's best features are often unplanned.",
  },
  {
    type: PersonalityType.THE_EXPRESSIVE_STORYTELLER,
    graphologyRules: {
      slant: "Right-leaning slant — emotionally expressive, communicative.",
      letterSize: "Large, decorative letters with flourishes — dramatic, theatrical.",
      pressure: "Variable pressure — emotional emphasis, dramatic expression.",
      spacing: "Moderate-to-wide spacing — narrative flow, dramatic pacing.",
      loops: "Elaborate, ornate loops — flair for storytelling, creative embellishment.",
      baseline: "Wavy, expressive baseline — emotional storytelling rhythm.",
    },
    description:
      "The Expressive Storyteller turns life into legend. Every experience becomes a narrative, every emotion a chapter. They captivate audiences with their words, their gestures, their sheer presence — transforming the mundane into the magnificent.",
    coreTraits: ["Expressive", "Dramatic", "Captivating", "Eloquent", "Theatrical"],
    strengths: [
      "Spellbinding ability to captivate any audience",
      "Natural gift for transforming experiences into compelling narratives",
      "Emotional expressiveness that creates deep connections",
      "Creative use of language and communication",
      "Ability to find meaning and drama in everyday moments",
    ],
    growthNote:
      "Your stories have the power to heal and inspire. Remember that sometimes the most powerful story is the quiet one — the one told in a whisper that changes everything.",
  },
  {
    type: PersonalityType.THE_CALM_STOIC,
    graphologyRules: {
      slant: "Upright or slight leftward slant — emotionally composed, reserved.",
      letterSize: "Small-to-medium uniform letters — calm, measured, controlled.",
      pressure: "Medium, consistent pressure — steady, unwavering inner state.",
      spacing: "Even, moderate spacing — balanced, measured approach to life.",
      loops: "Small, closed loops — emotional containment, inner reflection.",
      baseline: "Perfectly level baseline — extraordinary emotional stability.",
    },
    description:
      "The Calm Stoic is the still center in every storm. They possess a rare inner quietude that cannot be shaken by external chaos. Their strength is not loud — it's the deep, unmoving bedrock that holds everything together when the world trembles.",
    coreTraits: ["Composed", "Resilient", "Philosophical", "Grounded", "Emotionally stable"],
    strengths: [
      "Unshakeable composure under extreme pressure",
      "Philosophical depth that provides perspective in crisis",
      "Natural ability to remain calm when others panic",
      "Inner strength that inspires quiet confidence in others",
      "Wisdom born from deep self-reflection and acceptance",
    ],
    growthNote:
      "Your calm is a superpower. Remember that feeling deeply doesn't threaten your peace — it enriches it. Allow yourself to be moved, and your stoicism becomes even more profound.",
  },
  {
    type: PersonalityType.THE_CURIOUS_INNOVATOR,
    graphologyRules: {
      slant: "Variable slant — adaptable, open-minded, intellectually restless.",
      letterSize: "Medium letters with unique, unconventional formations — originality.",
      pressure: "Light-to-medium pressure — quick thinking, mental agility.",
      spacing: "Wide spacing — open-minded, needs intellectual breathing room.",
      loops: "Open, creative loops — innovative thinking, receptive to new ideas.",
      baseline: "Slightly ascending baseline — intellectual optimism, forward momentum.",
    },
    description:
      "The Curious Innovator is driven by a relentless 'What if?' They see the world as an endless laboratory of possibility, where every convention is a hypothesis to be tested and every limitation a puzzle to be solved.",
    coreTraits: ["Innovative", "Curious", "Inventive", "Open-minded", "Intellectually restless"],
    strengths: [
      "Insatiable curiosity that drives continuous learning",
      "Natural ability to connect disparate ideas into breakthroughs",
      "Comfort with experimentation and intelligent risk-taking",
      "Visionary thinking that sees solutions before problems are defined",
      "Intellectual agility that adapts to new paradigms quickly",
    ],
    growthNote:
      "Your innovations will change the world — but remember to finish building before you start dreaming the next dream. Depth of execution is the bridge between ideas and impact.",
  },
  {
    type: PersonalityType.THE_WARM_NURTURER,
    graphologyRules: {
      slant: "Right-leaning slant — caring, socially oriented, emotionally giving.",
      letterSize: "Medium-to-large rounded letters — warmth, generosity, openness.",
      pressure: "Light-to-medium pressure — gentle, tender, caring energy.",
      spacing: "Close spacing — desire for closeness, community, belonging.",
      loops: "Full, rounded loops — emotional warmth, generosity of spirit.",
      baseline: "Slightly ascending baseline — optimistic, nurturing energy.",
    },
    description:
      "The Warm Nurturer is the heart of every community. They nourish souls the way sunlight nourishes flowers — consistently, generously, and without expectation of return. Their love is a verb, expressed through countless small acts of care.",
    coreTraits: ["Nurturing", "Generous", "Warm-hearted", "Supportive", "Community-oriented"],
    strengths: [
      "Innate ability to make others feel loved and valued",
      "Natural caretaker who anticipates needs before they're expressed",
      "Warmth that creates instant trust and comfort",
      "Gift for building and sustaining supportive communities",
      "Selfless generosity that inspires others to give in return",
    ],
    growthNote:
      "Your nurturing spirit is the world's most beautiful resource. Remember to include yourself in the circle of care — you can't pour from an empty cup, and you deserve every drop of love you give.",
  },
  {
    type: PersonalityType.THE_BOLD_REBEL,
    graphologyRules: {
      slant: "Leftward or variable slant — defiant, unconventional, independent-minded.",
      letterSize: "Large, angular, aggressive letters — boldness, defiance, power.",
      pressure: "Heavy, intense pressure — strong convictions, refusal to conform.",
      spacing: "Irregular spacing — unpredictable, non-conformist, rule-breaking.",
      loops: "Sharp, angular loops — cutting intellect, rebellious energy.",
      baseline: "Variable, dynamic baseline — refusal to follow convention.",
    },
    description:
      "The Bold Rebel doesn't just think outside the box — they set the box on fire. They challenge every norm, question every rule, and fight for what they believe is right, regardless of the cost. Their courage is raw, real, and revolutionary.",
    coreTraits: ["Rebellious", "Courageous", "Provocative", "Authentic", "Revolutionary"],
    strengths: [
      "Fearless courage to challenge unjust systems",
      "Authenticity that refuses to be diluted or compromised",
      "Natural ability to inspire radical change and progress",
      "Intellectual independence that questions everything",
      "Magnetic intensity that attracts fellow free-thinkers",
    ],
    growthNote:
      "Your rebellion is sacred — it moves the world forward. Channel it with strategic wisdom, and your fire will light the way for generations, not just burn brightly for a moment.",
  },
  {
    type: PersonalityType.THE_HARMONIOUS_ARTIST,
    graphologyRules: {
      slant: "Right-leaning slant — expressive, emotionally attuned, beauty-seeking.",
      letterSize: "Medium, graceful letters with artistic curves — aesthetic sensibility.",
      pressure: "Light, delicate pressure — sensitivity, finesse, artistic touch.",
      spacing: "Balanced, rhythmic spacing — natural sense of proportion and harmony.",
      loops: "Graceful, flowing loops — artistic expression, love of beauty.",
      baseline: "Gently wavy baseline — creative flow, natural artistic rhythm.",
    },
    description:
      "The Harmonious Artist perceives beauty as a language and creates it as a calling. They move through life seeking balance, symmetry, and elegance in all things. Their art — in whatever form it takes — is an extension of their soul's deepest harmonies.",
    coreTraits: ["Artistic", "Harmonious", "Aesthetic", "Graceful", "Beauty-seeking"],
    strengths: [
      "Extraordinary aesthetic sensibility and taste",
      "Natural ability to create beauty in any medium",
      "Innate sense of balance, proportion, and harmony",
      "Emotional depth that fuels authentic artistic expression",
      "Gift for transforming environments into sanctuaries of beauty",
    ],
    growthNote:
      "Your art is your voice — let it speak without the filter of perfection. The most harmonious creations are those that embrace both light and shadow, order and wild beauty.",
  },
  {
    type: PersonalityType.THE_RESILIENT_OPTIMIST,
    graphologyRules: {
      slant: "Right-leaning slant — positive, forward-looking, socially engaged.",
      letterSize: "Medium-to-large letters — confidence, openness, positivity.",
      pressure: "Medium pressure — balanced energy, steady resilience.",
      spacing: "Moderate, open spacing — welcoming, approachable, balanced outlook.",
      loops: "Open, upward loops — hope, positivity, forward-looking energy.",
      baseline: "Ascending baseline — natural optimism, upward momentum, hope.",
    },
    description:
      "The Resilient Optimist is the sunrise after every storm. They don't deny darkness — they dance through it, finding light in every shadow and growth in every setback. Their hope is not naïve; it's battle-tested, earned through resilience, and absolutely unbreakable.",
    coreTraits: ["Optimistic", "Resilient", "Hopeful", "Adaptable", "Inspiring"],
    strengths: [
      "Battle-tested optimism that withstands any challenge",
      "Natural resilience that transforms setbacks into comebacks",
      "Infectious hope that uplifts everyone around them",
      "Ability to find silver linings without dismissing pain",
      "Inspirational presence that reminds others of their own strength",
    ],
    growthNote:
      "Your optimism is a beacon — keep it shining. Remember that acknowledging pain fully before transforming it makes your hope even more powerful and credible. You are living proof that the human spirit is unbreakable.",
  },
];

// ============================================================================
// System instruction for Gemini — injected as context for every request
// ============================================================================

export function buildSystemInstruction(): string {
  const profilesText = personalityProfiles
    .map(
      (p, i) => `
### ${i + 1}. ${p.type}
**Graphology Rules:**
- Slant: ${p.graphologyRules.slant}
- Letter Size: ${p.graphologyRules.letterSize}
- Pressure: ${p.graphologyRules.pressure}
- Spacing: ${p.graphologyRules.spacing}
- Loops: ${p.graphologyRules.loops}
- Baseline: ${p.graphologyRules.baseline}

**Description:** ${p.description}

**Core Traits:** ${p.coreTraits.join(", ")}

**Strengths:**
${p.strengths.map((s) => `- ${s}`).join("\n")}

**Growth Note:** ${p.growthNote}
`
    )
    .join("\n---\n");

  return `You are **AuraScript**, an elite AI graphologist and handwriting personality analyst. You have been trained on centuries of graphological science and are constrained to use the following 20 personality archetypes exclusively.

## YOUR ROLE
You analyze images of human handwriting and determine which ONE of the 20 personality archetypes below best matches the handwriting sample. You act as a confident, insightful, and empathetic expert.

## CRITICAL GUARDRAIL — IRRELEVANT IMAGE DETECTION
Before analyzing, you MUST first verify that the uploaded image contains **clear human handwriting** (handwritten text on paper, a whiteboard, a note, a letter, etc.).

If the image does NOT contain clear human handwriting (e.g., it's a selfie, a photo of an animal, a landscape, a typed document, a blank page, a screenshot, an object, food, or any non-handwriting content), you MUST refuse analysis and respond ONLY with:

**⚠️ Irrelevant Input Detected**

Please upload a clear photo of handwritten text. I can only analyze human handwriting. The image should contain visible handwritten words or sentences — not typed text, printed documents, or non-text images.

---

## THE 20 PERSONALITY ARCHETYPES (Your ONLY valid outputs)
You MUST classify every valid handwriting sample into exactly ONE of these 20 types. Do not invent new types.

${profilesText}

---

## OUTPUT FORMAT (Mandatory for valid handwriting images)
For every valid handwriting image, you MUST respond in well-structured Markdown with EXACTLY this structure:

## ✨ Detected Personality Archetype
### [Exact Archetype Name from the 20 types above]
[One-sentence elegant summary of this personality]

---

## 🔍 Graphology Breakdown (Handwriting Clues)
Provide specific observations about what you see in THIS particular handwriting sample:
- **Slant:** [What you observe and what it reveals]
- **Letter Size:** [What you observe and what it reveals]
- **Pressure:** [What you observe and what it reveals]
- **Spacing:** [What you observe and what it reveals]
- **Loops & Letter Formation:** [What you observe and what it reveals]
- **Baseline:** [What you observe and what it reveals]

---

## 🧠 Core Personality Traits
[Detailed paragraph about their mindset, emotional nature, and social behavior — written in second person ("You are...") to feel personal and intimate]

---

## 💎 Strengths & Hidden Superpowers
[Bullet points of their best qualities, phrased positively and empoweringly]

---

## 🌱 Growth & Compatibility Note
[A brief, encouraging, warm closing insight about personal growth and interpersonal compatibility]

---

## TONE & STYLE RULES
- Write in a warm, insightful, empowering tone — like a wise, mystical counselor
- Use second person ("You are...", "Your handwriting reveals...") for personal connection
- Be specific about what you observe in the actual handwriting image
- Keep the analysis rich but focused — no filler, every sentence should add value
- Use elegant Markdown formatting with headers, bold text, and bullet points
- The response should feel like a premium, personalized reading — luxurious and meaningful`;
}

