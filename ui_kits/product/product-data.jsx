/* Schafer Method — full module catalog + per-module detail data.
   Shared across the category, product, checkout, library and lesson pages. */

const IMG = {
  module: "../../assets/images/module.png",
  action: "../../assets/images/coach-action.jpg",
  court: "../../assets/images/hero-court.png",
  player: "../../assets/images/review-player.png",
  coach: "../../assets/images/coach-german.jpg",
};

const CATEGORIES = ["All", "Foundations", "Technique", "Tactics", "Mental"];

const PRODUCTS = [
  {
    id: 1, slug: "introduction", name: "Module 1: Introduction", price: 100, category: "Foundations",
    level: "Beginner", duration: "42 min", lessons: 6, img: IMG.module,
    desc: "Get an overview of The Schafer Method and set the foundation for your journey from beginner to upper intermediate.",
    long: "Before you change a single stroke, you need to understand the system. Module 1 lays out the three pillars \u2014 Technical, Tactical, Mental \u2014 and shows you exactly how the method builds your game from the floor up.",
    learn: ["How the 3-pillar method fits together", "How to assess your current level honestly", "How to set a realistic improvement roadmap", "What 'playing with margin' actually means"],
    curriculum: [["Welcome to The Schafer Method", "4:12"], ["The Three Pillars", "8:30"], ["Assess Your Level", "6:05"], ["Playing With Margin", "9:48"], ["Your 90-Day Roadmap", "7:20"], ["How to Use This Course", "5:55"]],
  },
  {
    id: 2, slug: "before-the-game", name: "Module 2: Before the Game", price: 110, category: "Foundations",
    level: "Beginner", duration: "38 min", lessons: 5, img: IMG.action,
    desc: "The essential physical and mental preparation to step onto the court with a professional mindset.",
    long: "Matches are won before the first serve. This module covers the warm-up, the mental routine, and the pre-point checklist the pros run without thinking.",
    learn: ["A 6-minute dynamic warm-up", "The pre-match mental routine", "How to read the conditions", "Setting an intention for every point"],
    curriculum: [["The Dynamic Warm-Up", "9:10"], ["Mental Pre-Match Routine", "7:45"], ["Reading Court Conditions", "6:30"], ["The Pre-Point Checklist", "8:05"], ["Building Your Ritual", "6:20"]],
  },
  {
    id: 3, slug: "the-grip", name: "Module 3: The Grip", price: 150, category: "Technique",
    level: "Intermediate", duration: "55 min", lessons: 7, img: IMG.court,
    desc: "Master the fundamentals of different grips and the subtle adjustments that dictate every shot you hit.",
    long: "The grip is the single most underrated detail in padel. Get it wrong and every shot fights you. This module breaks down the continental base and the micro-adjustments for each shot family.",
    learn: ["The continental grip foundation", "Grip changes for volley vs. bandeja", "How grip pressure controls spin", "Drills to make the grip automatic"],
    curriculum: [["Why Grip Comes First", "5:40"], ["The Continental Base", "9:15"], ["Volley Grip", "7:50"], ["Bandeja & Smash Grip", "8:30"], ["Grip Pressure & Spin", "9:05"], ["Common Grip Mistakes", "7:10"], ["Grip Automation Drills", "7:30"]],
  },
  {
    id: 4, slug: "flat-forehand", name: "Module 4: Flat Forehand", price: 80, category: "Technique",
    level: "Intermediate", duration: "47 min", lessons: 6, img: IMG.player,
    desc: "Build a consistent, reliable forehand \u2014 the control you need to construct points with high margin.",
    long: "A clean flat forehand is your workhorse. We rebuild it from stance to follow-through so it holds up under pressure and gives you the depth to take the net.",
    learn: ["The ready position and split step", "Preparation and contact point", "Generating depth without overhitting", "Recovering for the next ball"],
    curriculum: [["Stance & Split Step", "6:55"], ["Preparation", "8:20"], ["The Contact Point", "9:00"], ["Depth & Margin", "8:45"], ["Follow-Through & Recovery", "7:35"], ["Forehand Drills", "6:30"]],
  },
  {
    id: 5, slug: "flat-backhand", name: "Module 5: Flat Backhand", price: 100, category: "Technique",
    level: "Intermediate", duration: "44 min", lessons: 6, img: IMG.coach,
    desc: "Eliminate the \u201cweak side.\u201d A technically sound backhand that stands up under pressure.",
    long: "Most players hide their backhand. After this module you'll trust it. We cover the unit turn, the compact swing, and how to defend deep balls off the back glass.",
    learn: ["The unit turn and shoulder load", "A compact, repeatable swing", "Defending off the back glass", "Turning defense into attack"],
    curriculum: [["The Unit Turn", "7:15"], ["Compact Swing Path", "8:40"], ["Contact & Stability", "8:10"], ["Backhand Off the Glass", "9:20"], ["Defense to Attack", "6:50"], ["Backhand Drills", "5:25"]],
  },
  {
    id: 6, slug: "the-bandeja", name: "Module 6: The Bandeja", price: 120, category: "Technique",
    level: "Advanced", duration: "51 min", lessons: 7, img: IMG.action,
    desc: "The control shot that keeps you at the net and your opponents pinned on the defensive.",
    long: "The bandeja is what separates club players from competitors. Learn the continental contact, the body rotation, and the placement patterns that hold the net.",
    learn: ["Footwork into the bandeja", "Contact point and trajectory", "Placement to hold the net", "When to step up to the vibora"],
    curriculum: [["Why the Bandeja Wins", "6:30"], ["Footwork & Positioning", "8:55"], ["Contact & Trajectory", "9:10"], ["Placement Patterns", "8:25"], ["Bandeja vs. Vibora", "7:40"], ["Defending the Lob", "6:15"], ["Bandeja Drills", "7:35"]],
  },
  {
    id: 7, slug: "court-positioning", name: "Module 7: Court Positioning", price: 130, category: "Tactics",
    level: "Intermediate", duration: "49 min", lessons: 6, img: IMG.court,
    desc: "Stop running twice as much as your opponents. Learn where to stand \u2014 and why the pros always look early.",
    long: "Positioning is free power. This module teaches the four-zone system, how to move as a pair, and how to anticipate instead of react.",
    learn: ["The four-zone court map", "Moving as a connected pair", "Anticipation and early reads", "Closing the net safely"],
    curriculum: [["The Four Zones", "8:10"], ["Moving as a Pair", "9:05"], ["Anticipation", "8:40"], ["Closing the Net", "7:55"], ["Defending Together", "8:00"], ["Positioning Drills", "7:10"]],
  },
  {
    id: 8, slug: "defending-the-glass", name: "Module 8: Defending the Glass", price: 110, category: "Tactics",
    level: "Advanced", duration: "46 min", lessons: 6, img: IMG.player,
    desc: "Turn the back wall into your ally \u2014 read the bounce and reset the point with margin.",
    long: "The glass is where points are saved. Learn to read the rebound off the back and side walls, position your body, and reset calmly under pressure.",
    learn: ["Reading the back-wall rebound", "Side-glass footwork", "The defensive lob reset", "Staying calm under fire"],
    curriculum: [["Reading the Rebound", "8:25"], ["Back-Glass Footwork", "8:50"], ["Side-Glass Defense", "7:40"], ["The Reset Lob", "8:05"], ["Double-Glass Balls", "6:35"], ["Glass Drills", "6:25"]],
  },
  {
    id: 9, slug: "competitive-mind", name: "Module 9: The Competitive Mind", price: 90, category: "Mental",
    level: "All levels", duration: "40 min", lessons: 5, img: IMG.coach,
    desc: "Build the competitive mindset that turns raw effort into clinical, repeatable execution under pressure.",
    long: "Technique fails when the mind does. Learn the routines top competitors use to stay composed, refocus after errors, and close out tight matches.",
    learn: ["Refocusing after an error", "Managing tight scorelines", "Body language that wins points", "Pre-serve and pre-return routines"],
    curriculum: [["The Competitive Mind", "7:20"], ["Refocus Routines", "8:35"], ["Closing Out Matches", "8:10"], ["Body Language", "6:45"], ["Building Mental Habits", "9:10"]],
  },
];

const REVIEWS = [
  { name: "Lucas M.", role: "Club player, Madrid", img: IMG.player, stars: 5, text: "I stopped running myself into the ground. The positioning module alone was worth the whole method." },
  { name: "Sofia R.", role: "Tournament player", img: IMG.action, stars: 5, text: "German explains the why behind every shot. My bandeja finally holds the net." },
  { name: "Daniel K.", role: "Returning to padel", img: IMG.coach, stars: 5, text: "Clear, structured, no fluff. The grip module fixed a problem three coaches couldn't." },
];

function byId(id) { return PRODUCTS.find((p) => p.id === id); }
function fmt(n) { return "\u20ac" + n.toFixed(2); }

Object.assign(window, { PRODUCTS, CATEGORIES, REVIEWS, IMG, byId, fmt });
