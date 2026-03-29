import { useState, useEffect } from "react";

// ─── Google Fonts ────────────────────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Barlow:wght@400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #fff; }
    :root {
      --red: #BB1919;
      --red-dark: #8B1010;
      --red-light: #f5e6e6;
      --black: #1A1A1A;
      --grey-dark: #3D3D3D;
      --grey-mid: #6B6B6B;
      --grey-light: #F2F2F2;
      --white: #FFFFFF;
      --font-display: 'Barlow Condensed', sans-serif;
      --font-body: 'Barlow', sans-serif;
    }
  `}</style>
);

// ─── Constants ───────────────────────────────────────────────────────────────
const PHASE = {
  SPLASH: "SPLASH",
  EDITOR_SETUP: "EDITOR_SETUP",
  ROUND1_INTRO: "ROUND1_INTRO",
  ROUND1_PASS: "ROUND1_PASS",
  ROUND1_ROLE: "ROUND1_ROLE",
  THEME_SELECT: "THEME_SELECT",
  GENERATING: "GENERATING",
  ROUND2_INTRO: "ROUND2_INTRO",
  ROUND2_PASS: "ROUND2_PASS",
  ROUND2_INFO: "ROUND2_INFO",
  ACTIVE: "ACTIVE",
  REVEAL: "REVEAL",
  ROUND_END: "ROUND_END",
  FINAL_SCORES: "FINAL_SCORES",
  HOW_TO_PLAY: "HOW_TO_PLAY",
};

// ─── Styles ──────────────────────────────────────────────────────────────────
const S = {
  app: {
    fontFamily: "var(--font-body)",
    background: "var(--white)",
    minHeight: "100vh",
    maxWidth: 480,
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    overflow: "hidden",
  },
  // Header bar
  header: {
    background: "var(--red)",
    padding: "12px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexShrink: 0,
  },
  headerTitle: {
    fontFamily: "var(--font-display)",
    fontWeight: 900,
    fontSize: 22,
    color: "var(--white)",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  headerSub: {
    fontFamily: "var(--font-body)",
    fontSize: 11,
    color: "rgba(255,255,255,0.75)",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
  },
  // Scrollable content
  content: {
    flex: 1,
    overflowY: "auto",
    padding: "24px 20px",
    display: "flex",
    flexDirection: "column",
  },
  // Splash
  splashWrap: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    textAlign: "center",
  },
  splashLogo: {
    fontFamily: "var(--font-display)",
    fontWeight: 900,
    fontSize: 72,
    color: "var(--red)",
    letterSpacing: "-0.02em",
    lineHeight: 1,
    textTransform: "uppercase",
  },
  splashTagline: {
    fontFamily: "var(--font-body)",
    fontSize: 16,
    color: "var(--grey-mid)",
    marginTop: 12,
    fontStyle: "italic",
    letterSpacing: "0.02em",
  },
  splashDivider: {
    width: 48,
    height: 4,
    background: "var(--red)",
    margin: "28px auto",
  },
  // Typography
  headline: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 36,
    color: "var(--black)",
    textTransform: "uppercase",
    lineHeight: 1.1,
    letterSpacing: "0.02em",
  },
  subheadline: {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 22,
    color: "var(--black)",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
  body: {
    fontFamily: "var(--font-body)",
    fontSize: 15,
    color: "var(--grey-dark)",
    lineHeight: 1.6,
  },
  label: {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 11,
    color: "var(--grey-mid)",
    textTransform: "uppercase",
    letterSpacing: "0.14em",
  },
  // Inputs
  input: {
    width: "100%",
    padding: "14px 16px",
    fontSize: 16,
    fontFamily: "var(--font-body)",
    border: "2px solid #E0E0E0",
    borderRadius: 0,
    outline: "none",
    color: "var(--black)",
    background: "var(--white)",
    transition: "border-color 0.15s",
  },
  // Buttons
  btnPrimary: {
    width: "100%",
    padding: "16px 24px",
    background: "var(--red)",
    color: "var(--white)",
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: 20,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    border: "none",
    cursor: "pointer",
    borderRadius: 0,
    transition: "background 0.15s, transform 0.1s",
  },
  btnSecondary: {
    width: "100%",
    padding: "14px 24px",
    background: "transparent",
    color: "var(--red)",
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 18,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    border: "2px solid var(--red)",
    cursor: "pointer",
    borderRadius: 0,
    transition: "all 0.15s",
  },
  btnGhost: {
    padding: "10px 20px",
    background: "transparent",
    color: "var(--grey-mid)",
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    border: "1px solid #E0E0E0",
    cursor: "pointer",
    borderRadius: 0,
  },
  // Cards
  card: {
    background: "var(--grey-light)",
    padding: "20px",
    borderLeft: "4px solid var(--red)",
    marginBottom: 16,
  },
  cardWhite: {
    background: "var(--white)",
    padding: "20px",
    border: "1px solid #E8E8E8",
    marginBottom: 12,
  },
  // Role reveal panels
  roleFakeNews: {
    background: "var(--red)",
    color: "var(--white)",
    padding: "28px 24px",
    textAlign: "center",
  },
  roleCredible: {
    background: "var(--black)",
    color: "var(--white)",
    padding: "28px 24px",
    textAlign: "center",
  },
  // Breaking news bar
  breakingBar: {
    background: "var(--red)",
    padding: "10px 20px",
    display: "flex",
    alignItems: "center",
    gap: 12,
    flexShrink: 0,
  },
  breakingLabel: {
    fontFamily: "var(--font-display)",
    fontWeight: 900,
    fontSize: 13,
    color: "var(--white)",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    background: "var(--white)",
    color: "var(--red)",
    padding: "2px 8px",
    flexShrink: 0,
  },
  breakingText: {
    fontFamily: "var(--font-body)",
    fontSize: 13,
    color: "var(--white)",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  // Divider
  divider: {
    height: 1,
    background: "#E8E8E8",
    margin: "20px 0",
  },
  // Player list items
  playerItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 16px",
    borderBottom: "1px solid #F0F0F0",
  },
  // Countdown
  countdown: {
    fontFamily: "var(--font-display)",
    fontWeight: 900,
    fontSize: 64,
    color: "var(--red)",
    textAlign: "center",
    lineHeight: 1,
  },
  // Verdict screens
  verdictWrap: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
    textAlign: "center",
  },
  verdictWord: {
    fontFamily: "var(--font-display)",
    fontWeight: 900,
    fontSize: 56,
    textTransform: "uppercase",
    letterSpacing: "0.02em",
    lineHeight: 1,
  },
  // Theme buttons
  themeBtn: {
    padding: "14px 16px",
    background: "var(--grey-light)",
    border: "2px solid transparent",
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 16,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    color: "var(--black)",
    cursor: "pointer",
    textAlign: "left",
    transition: "all 0.15s",
    marginBottom: 8,
    width: "100%",
  },
  themeBtnSelected: {
    background: "var(--red-light)",
    border: "2px solid var(--red)",
    color: "var(--red)",
  },
  // Difficulty
  diffRow: {
    display: "flex",
    gap: 12,
    marginTop: 8,
  },
  diffBtn: {
    flex: 1,
    padding: "14px",
    border: "2px solid #E0E0E0",
    background: "var(--white)",
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 16,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    cursor: "pointer",
    transition: "all 0.15s",
    color: "var(--grey-dark)",
  },
  diffBtnSelected: {
    border: "2px solid var(--red)",
    background: "var(--red)",
    color: "var(--white)",
  },
  // Spacer
  spacer: (h = 16) => ({ height: h }),
  // Active phase player buttons
  activePlayer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 16px",
    border: "1px solid #E8E8E8",
    marginBottom: 8,
    background: "var(--white)",
  },
  activePlayerName: {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 18,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    color: "var(--black)",
  },

  factCheckBtn: {
    padding: "6px 14px",
    background: "var(--black)",
    color: "var(--white)",
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: 13,
    letterSpacing: "0.06em",
    border: "none",
    cursor: "pointer",
    textTransform: "uppercase",
    marginLeft: 8,
  },
  guessLabel: {
    fontFamily: "var(--font-display)",
    fontSize: 12,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    padding: "3px 8px",
    marginLeft: 8,
  },
  // Score items
  scoreRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 0",
    borderBottom: "1px solid #F0F0F0",
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function assignRoles(playerCount) {
  if (playerCount === 1) {
    // 2-player mode: single player is randomly either role
    return Math.random() < 0.5 ? ["CREDIBLE_SOURCE"] : ["FAKE_NEWS"];
  }
  // 3+ players: always 1 Credible Source, rest Fake News, shuffled
  const roles = ["CREDIBLE_SOURCE", ...Array(playerCount - 1).fill("FAKE_NEWS")];
  return shuffle(roles);
}

// ─── Countdown component ─────────────────────────────────────────────────────
function Countdown({ seconds, onDone }) {
  const [t, setT] = useState(seconds);
  useEffect(() => {
    if (t <= 0) { onDone(); return; }
    const id = setTimeout(() => setT(t - 1), 1000);
    return () => clearTimeout(id);
  }, [t]);
  return (
    <div style={{ textAlign: "center", padding: "20px 0" }}>
      <div style={S.countdown}>{t}</div>
      <div style={{ ...S.label, marginTop: 8 }}>seconds remaining</div>
    </div>
  );
}


// ─── Card Bank (used instead of live API — network not available in artifacts) ─
const CARD_BANK = {
  "Cantonese Slang": [
    { term: "on9", real_meaning: "Cantonese slang meaning incredibly stupid or idiotic, derived from a vulgar root word.", hints: ["Social handle", "Insult", "Tourist Attraction"] },
    { term: "KamL", real_meaning: "Cantonese slang for a socially awkward, nerdy or cringeworthy person.", hints: ["Numerology", "Personality", "Fashion"] },
    { term: "siu yeh", real_meaning: "Cantonese term for late night snack or supper (宵夜).", hints: ["Astrology", "Cuisine", "Ritual"] },
    { term: "DLLM", real_meaning: "Cantonese profanity abbreviation for Diu Lei Lo Mo — f**k your mum. One of the harshest curse phrases in the language.", hints: ["Diplomacy", "Profanity", "Chemistry"] },
    { term: "03", real_meaning: "Cantonese internet slang meaning someone who makes no sound or has no presence, from zero + three (sounds like 'sound' in Cantonese). Commonly used in livestreaming when viewers type in the chatroom to let the host know their sound is off.", hints: ["Numerology", "Livestreaming", "Music"] },
    { term: "pok gai", real_meaning: "A Cantonese curse wishing someone to drop dead in the street. Used as a strong expletive.", hints: ["Dating", "Profanity", "Theatre"] },
    { term: "mo lei tau", real_meaning: "A Cantonese comedic style meaning absurdist nonsense humour, popularised by Stephen Chow films.", hints: ["Philosophy", "Comedy", "Linguistics"] },
    { term: "ham sap", real_meaning: "Cantonese slang for a pervy or lecherous person, literally meaning salty wet.", hints: ["Meteorology", "Cuisine", "Personality"] },
  ],
  "Science & Biology": [
    { term: "Myrmecophyte", real_meaning: "A plant that lives in symbiosis with ants, providing them shelter in hollow thorns or stems in exchange for protection.", hints: ["Warfare", "Chemistry", "Botany"] },
    { term: "Eigengrau", real_meaning: "The dark grey colour humans see in total darkness — the brain's default visual noise when there is no light input.", hints: ["Neuroscience", "Physics", "Folklore"] },
    { term: "Phytoncide", real_meaning: "Chemicals released by trees with antimicrobial properties, believed to boost human immune function during forest bathing.", hints: ["Perfumery", "Biology", "Warfare"] },
    { term: "Baader-Meinhof", real_meaning: "The phenomenon where you learn something new and then start noticing it everywhere. Also called frequency illusion.", hints: ["Politics", "Psychology", "Fashion"] },
    { term: "Proprioception", real_meaning: "The body's ability to sense its own position and movement in space without looking — your sixth sense.", hints: ["Dance", "Neuroscience", "Engineering"] },
  ],
  "History & Politics": [
    { term: "Roorback", real_meaning: "A fabricated story used to damage a political opponent, originating from a fake travelogue used in the 1844 US presidential election.", hints: ["Travel", "Politics", "Botany"] },
    { term: "Overton Window", real_meaning: "The range of political ideas considered acceptable by the mainstream public at any given time, named after policy analyst Joseph Overton.", hints: ["Architecture", "Broadcasting", "Political theory"] },
    { term: "Gerrymandering", real_meaning: "Manipulating electoral district boundaries to favour a particular party, named after Governor Elbridge Gerry whose 1812 district looked like a salamander.", hints: ["Electoral politics", "Cartography", "Biology"] },
    { term: "Potemkin Village", real_meaning: "A false or deceptive construction designed to impress, from the fake villages allegedly built for Catherine the Great's tour of Crimea.", hints: ["Theatre", "Diplomacy", "Engineering"] },
    { term: "Casus Belli", real_meaning: "A Latin term meaning an act or event that justifies or provokes a war or conflict — the official reason given to start a fight.", hints: ["Medicine", "Military", "Religion"] },
    { term: "Realpolitik", real_meaning: "Politics or diplomacy based on practical and material considerations rather than ideological or ethical ones, originating in 19th century Germany.", hints: ["Economics", "Political theory", "Philosophy"] },
    { term: "Appeasement", real_meaning: "The policy of making concessions to an aggressive power to avoid conflict, most associated with Neville Chamberlain's dealings with Hitler in 1938.", hints: ["Psychology", "Diplomacy", "Law"] },
  ],
  "Internet & Tech": [
    { term: "Enshittification", real_meaning: "The gradual decline of online platforms as they shift from serving users to extracting value from them, coined by Cory Doctorow in 2022.", hints: ["Ecology", "Tech culture", "Publishing"] },
    { term: "Dogfooding", real_meaning: "When a company uses its own product internally before releasing it — short for eating your own dog food.", hints: ["Agriculture", "Product development", "Psychology"] },
    { term: "Heisenbug", real_meaning: "A software bug that disappears or changes when you attempt to observe or debug it, named after Heisenberg's uncertainty principle.", hints: ["Software", "Folklore", "Quantum physics"] },
    { term: "Bikeshedding", real_meaning: "Spending disproportionate time on trivial decisions while ignoring complex important ones — from Parkinson's Law of Triviality.", hints: ["Architecture", "Workplace behaviour", "Sociology"] },
    { term: "Dark Pattern", real_meaning: "A user interface trick deliberately designed to deceive users into doing things they did not intend, like unwanted subscriptions.", hints: ["Warfare", "Textiles", "UX design"] },
  ],
  "Art & Literature": [
    { term: "Ekphrasis", real_meaning: "A literary technique of describing a work of visual art in vivid written detail, originating in ancient Greek rhetoric.", hints: ["Medicine", "Rhetoric", "Religion"] },
    { term: "Chiaroscuro", real_meaning: "An Italian art technique using stark contrast between light and dark areas to create depth and drama, mastered by Caravaggio.", hints: ["Painting", "Theatre", "Geology"] },
    { term: "MacGuffin", real_meaning: "A plot device — an object or goal that motivates characters but has little narrative relevance itself. Popularised by Alfred Hitchcock.", hints: ["Cookery", "Storytelling", "Engineering"] },
    { term: "Mise en abyme", real_meaning: "A technique where a story contains a miniature copy of itself — like a painting within a painting or a play within a play.", hints: ["Mathematics", "Narrative structure", "Religion"] },
    { term: "Pastiche", real_meaning: "A work of art, literature or music that imitates the style of a previous work or artist, usually as a tribute rather than a parody.", hints: ["Cuisine", "Art", "Law"] },
    { term: "Deus ex machina", real_meaning: "A plot device where an unlikely or implausible solution suddenly resolves a seemingly unsolvable problem — literally god from the machine in Latin.", hints: ["Engineering", "Storytelling", "Religion"] },
    { term: "Pathos", real_meaning: "A quality in art, literature or speech that evokes a feeling of sadness, sympathy or pity in the audience.", hints: ["Medicine", "Rhetoric", "Philosophy"] },
  ],
  "Geography & Places": [
    { term: "Antipode", real_meaning: "The point on Earth directly opposite another point. The antipode of London is in the South Pacific Ocean near New Zealand.", hints: ["Philosophy", "Geography", "Medicine"] },
    { term: "Isthmus", real_meaning: "A narrow strip of land with water on both sides connecting two larger landmasses, such as the Isthmus of Panama.", hints: ["Landforms", "Mythology", "Medicine"] },
    { term: "Fjord", real_meaning: "A long, narrow sea inlet between steep cliffs, formed by glacial erosion. Common in Norway, New Zealand and Chile.", hints: ["Architecture", "Folklore", "Geology"] },
    { term: "Microstate", real_meaning: "A sovereign state with a very small land area or population, such as Monaco, San Marino or Liechtenstein.", hints: ["Biology", "Political geography", "Law"] },
    { term: "Exclave", real_meaning: "A portion of a country's territory that is geographically separated from the main part by another country — like Kaliningrad for Russia.", hints: ["Law", "Political geography", "Architecture"] },
    { term: "Panhandle", real_meaning: "A narrow strip of territory extending from a larger territory, resembling the handle of a frying pan — like the Oklahoma Panhandle.", hints: ["Cookery", "Geography", "Urban planning"] },
    { term: "Terroir", real_meaning: "A French concept describing how the environment — soil, climate, terrain — gives a food or wine its distinctive character and taste.", hints: ["Architecture", "Wine", "Medicine"] },
  ],
  "Food & Drink": [
    { term: "Maillard Reaction", real_meaning: "The chemical reaction between amino acids and reducing sugars that creates the brown crust and rich flavours when cooking food.", hints: ["Photography", "Food science", "Warfare"] },
    { term: "Potlikker", real_meaning: "The nutrient-rich broth left in the pot after boiling greens — considered a delicacy in Southern American cooking.", hints: ["Cuisine", "Alchemy", "Folklore"] },
    { term: "Umami", real_meaning: "The fifth basic taste alongside sweet, sour, salty and bitter — a savoury, meaty depth found in soy sauce, mushrooms and aged cheese.", hints: ["Music", "Food", "Philosophy"] },
    { term: "Gastrique", real_meaning: "A sweet and sour sauce made by caramelising sugar then deglazing with vinegar, used as a base for savoury sauces in French cuisine.", hints: ["Cooking", "Textiles", "Medicine"] },
    { term: "Deglaze", real_meaning: "A cooking technique where liquid is added to a hot pan to loosen and dissolve the browned bits of food stuck to the bottom, creating a flavourful sauce.", hints: ["Chemistry", "Cooking technique", "Glasswork"] },
    { term: "Chiffonade", real_meaning: "A knife technique of slicing herbs or leafy vegetables into long, thin ribbons, from the French word for rags.", hints: ["Textiles", "Cookery", "Surgery"] },
    { term: "Corked", real_meaning: "A wine fault where the wine smells and tastes of musty cardboard or wet newspaper, caused by a contaminated cork.", hints: ["Carpentry", "Wine", "Medicine"] },
  ],
  "Random Mix": [
    { term: "Petrichor", real_meaning: "The distinctive earthy smell after rain on dry ground, caused by geosmin released by soil bacteria when water disturbs them.", hints: ["Alchemy", "Meteorology", "Astronomy"] },
    { term: "Sonder", real_meaning: "The realisation that every stranger you pass has a life as complex and vivid as your own — coined in the Dictionary of Obscure Sorrows.", hints: ["Cartography", "Medicine", "Philosophy"] },
    { term: "Hiraeth", real_meaning: "A Welsh word for a deep longing for a home or time that no longer exists, or perhaps never did — with a tinge of grief.", hints: ["Music", "Emotion", "Law"] },
    { term: "Tsundoku", real_meaning: "A Japanese word for buying books and letting them pile up unread — the stack of good intentions on your bedside table.", hints: ["Architecture", "Ritual", "Reading culture"] },
    { term: "Sillage", real_meaning: "A French perfumery term for the trail of scent left behind by a perfume as someone walks past. From the French word for wake of a ship.", hints: ["Navigation", "Perfumery", "Physics"] },
    { term: "Apophenia", real_meaning: "The tendency to perceive connections and meaningful patterns between unrelated things — a common feature of conspiracy thinking.", hints: ["Religion", "Psychology", "Mathematics"] },
  ],
  "Mythology": [
    { term: "Sisyphean", real_meaning: "Endlessly laborious and futile — from Sisyphus, condemned to roll a boulder uphill forever only for it to roll back down.", hints: ["Engineering", "Mythology", "Medicine"] },
    { term: "Nemesis", real_meaning: "The Greek goddess of retribution and divine punishment — now used to mean an archrival or inescapable downfall.", hints: ["Law", "Mythology", "Astronomy"] },
    { term: "Hubris", real_meaning: "Excessive pride that leads to downfall — in Greek tragedy, the fatal flaw that brings heroes to ruin.", hints: ["Psychology", "Philosophy", "Religion"] },
    { term: "Ragnarök", real_meaning: "The apocalyptic final battle between gods and giants in Norse mythology that destroys and then renews the world.", hints: ["Geology", "Mythology", "Military"] },
    { term: "Valkyrie", real_meaning: "Female figures in Norse mythology who chose which warriors lived or died in battle and escorted the worthy to Valhalla.", hints: ["Military", "Mythology", "Fashion"] },
    { term: "Ouroboros", real_meaning: "An ancient symbol of a serpent eating its own tail, representing the eternal cycle of birth, death and rebirth.", hints: ["Medicine", "Symbolism", "Chemistry"] },
    { term: "Anubis", real_meaning: "The Egyptian god of death depicted with a jackal's head, who weighed the hearts of the dead against a feather.", hints: ["Astronomy", "Mythology", "Medicine"] },
    { term: "Nyx", real_meaning: "The Greek goddess of night, so powerful even Zeus feared her — mother of Sleep, Death and Dreams.", hints: ["Astronomy", "Mythology", "Chemistry"] },
    { term: "Eris", real_meaning: "The goddess of discord who sparked the Trojan War by throwing a golden apple inscribed 'for the fairest' into a wedding feast.", hints: ["Politics", "Mythology", "Chemistry"] },
  ],
  "Pop Culture & Film": [
    { term: "Diegetic", real_meaning: "Sound that exists within the world of a film and can be heard by the characters, such as a radio playing in a scene.", hints: ["Music", "Film theory", "Philosophy"] },
    { term: "Auteur", real_meaning: "A filmmaker whose personal vision so dominates the production that they are considered the true author of the film.", hints: ["Law", "Film theory", "Cuisine"] },
    { term: "Kitsch", real_meaning: "Art or objects considered garish or overly sentimental, but appreciated ironically or for their nostalgic value.", hints: ["Art & aesthetics", "Architecture", "Medicine"] },
    { term: "Mise en scène", real_meaning: "Everything visible within the frame of a film shot — sets, lighting, actors, props and costume.", hints: ["Law", "Filmmaking", "Geography"] },
    { term: "Simulacrum", real_meaning: "A copy or representation of something where the original no longer exists — the copy becomes the reality.", hints: ["Medicine", "Philosophy", "Manufacturing"] },
    { term: "Verisimilitude", real_meaning: "The quality of appearing to be true or real, especially in fiction — making the audience believe the story.", hints: ["Law", "Architecture", "Rhetoric"] },
    { term: "Paratext", real_meaning: "Everything surrounding a text outside the main content — covers, blurbs, footnotes, titles and dedications.", hints: ["Anatomy", "Religion", "Publishing"] },
  ],
  "Medicine & The Body": [
    { term: "Borborygmus", real_meaning: "The rumbling or gurgling sound produced by gas moving through the intestines.", hints: ["Geology", "Medicine", "Emotion"] },
    { term: "Pareidolia", real_meaning: "The tendency to perceive meaningful patterns or images — especially faces — in random or unrelated stimuli.", hints: ["Religion", "Psychology", "Architecture"] },
    { term: "Apraxia", real_meaning: "The inability to perform purposeful or familiar movements despite having the physical and mental ability to do so.", hints: ["Dance", "Neurology", "Law"] },
    { term: "Dysphoria", real_meaning: "A profound state of unease, dissatisfaction or discomfort — the opposite of euphoria.", hints: ["Music", "Mental health", "Behaviour"] },
    { term: "Formication", real_meaning: "The abnormal sensation of insects crawling on or under the skin, with no physical cause. A symptom of certain neurological conditions.", hints: ["Entomology", "Neurology", "Folklore"] },
    { term: "Ptosis", real_meaning: "The drooping or falling of the upper eyelid, caused by weakness or damage to the muscles or nerves controlling it.", hints: ["Architecture", "Engineering", "Medicine"] },
    { term: "Nocturia", real_meaning: "A medical condition where a person wakes up during the night because they need to urinate.", hints: ["Astronomy", "Medicine", "Folklore"] },
    { term: "Crepitus", real_meaning: "A crackling, popping or grating sound or sensation produced by joints, tendons or fractured bones.", hints: ["Music", "Medicine", "Geology"] },
  ],
  "Sports & Games": [
    { term: "Zamboni", real_meaning: "A brand of ice resurfacing machine that smooths and cleans the ice between periods of play in ice hockey.", hints: ["Mythology", "Ice sports", "Cuisine"] },
    { term: "Schneid", real_meaning: "A losing streak in sports or card games, derived from the Yiddish word for tailor — to be cut down.", hints: ["Military", "Sports", "Medicine"] },
    { term: "Deke", real_meaning: "A deceptive move or feint in ice hockey used to get past an opponent, short for decoy.", hints: ["Military", "Ice hockey", "Emotion"] },
    { term: "Nutmeg", real_meaning: "In football, the act of kicking the ball through an opponent's legs and collecting it on the other side.", hints: ["Animals", "Football", "Musicals"] },
    { term: "Albatross", real_meaning: "In golf, scoring three under par on a single hole — also called a double eagle. Extremely rare.", hints: ["Behaviour", "Golf", "Mythology"] },
    { term: "Icing", real_meaning: "In ice hockey, a rule violation where a player shoots the puck from behind the centre line all the way to the opposing end without anyone touching it.", hints: ["Cuisine", "Ice hockey", "Law"] },
    { term: "Gambit", real_meaning: "A chess opening in which a player sacrifices a piece, usually a pawn, to gain a strategic advantage.", hints: ["Military", "Chess", "Theatre"] },
    { term: "Handicap", real_meaning: "A system used in sports to give weaker competitors an advantage, making competition more equal.", hints: ["Medicine", "Sports", "Law"] },
  ],
  "Lost in Translation": [
    { term: "Wabi-sabi", real_meaning: "The Japanese philosophy of finding beauty in imperfection and transience — a cracked bowl is more beautiful for having been broken.", hints: ["Anime", "Philosophy", "Emotion"] },
    { term: "Mono no aware", real_meaning: "The bittersweet awareness of impermanence — the gentle sadness of watching cherry blossoms fall.", hints: ["Technology", "Emotion", "Transportation"] },
    { term: "Shokunin", real_meaning: "A Japanese term for a craftsperson or artisan who pursues mastery with a sense of social obligation and lifelong devotion to their craft.", hints: ["Religion", "Craft", "Military"] },
    { term: "Ma", real_meaning: "A Japanese concept of negative space or meaningful pause — the silence between notes, the space between objects.", hints: ["Music", "Aesthetics", "Architecture"] },
    { term: "Verschlimmbessern", real_meaning: "To make something worse while trying to improve it.", hints: ["Engineering", "Behaviour", "Historical events"] },
    { term: "Torschlusspanik", real_meaning: "The panic of a closing door — anxiety about missed opportunities as one gets older, literally gate-closing panic.", hints: ["Architecture", "Psychology", "Military"] },
    { term: "Weltschmerz", real_meaning: "A deep world-weariness and sadness caused by comparing the world as it is to how it should be.", hints: ["Brand", "Emotion", "Medicine"] },
    { term: "Fingerspitzengefühl", real_meaning: "An intuitive sensitivity and delicate touch in handling difficult situations, literally fingertip feeling.", hints: ["Venue", "Skill", "Engineering"] },
    { term: "Tarab", real_meaning: "A state of musical ecstasy or emotional transport caused by Arabic music — a feeling of being carried away.", hints: ["Religion", "Music", "Emotion"] },
    { term: "Ya'aburnee", real_meaning: "An Arabic expression of deep love meaning may you bury me — wishing to die before a loved one so you never have to grieve them.", hints: ["Folklore", "Love", "Girl bands"] },
    { term: "Meraki", real_meaning: "Doing something with soul, creativity and love — putting a piece of yourself into your work.", hints: ["Cuisine", "Emotion", "Architecture"] },
    { term: "Philotimo", real_meaning: "A complex Greek virtue meaning love of honour — doing what is right out of dignity, pride and respect for others.", hints: ["Medicine", "Virtue", "Insult"] },
    { term: "Chutzpah", real_meaning: "Audacious nerve or brazen cheek — doing something outrageous with total confidence and no shame.", hints: ["Law", "Personality", "Virtue"] },
    { term: "Kvetch", real_meaning: "To complain persistently and whine about everything — or the person who does so.", hints: ["Medicine", "Behaviour", "Engineering"] },
    { term: "Schlep", real_meaning: "To carry or drag something heavy and awkward, or to make a tedious journey.", hints: ["Trade", "Action", "Geography"] },
    { term: "Mensch", real_meaning: "A person of integrity, honour and genuine goodness — someone you can truly rely on.", hints: ["Law", "Person", "Religion"] },
  ],
};
// Flatten all cards into one deck
const FULL_DECK = Object.values(CARD_BANK).flat();
const usedCardIndices = { indices: [] };

function getCard() {
  const available = FULL_DECK.filter((_, i) => !usedCardIndices.indices.includes(i));
  const pool = available.length > 0 ? available : FULL_DECK;
  if (available.length === 0) usedCardIndices.indices = [];
  const pick = Math.floor(Math.random() * pool.length);
  const actualIdx = FULL_DECK.indexOf(pool[pick]);
  usedCardIndices.indices.push(actualIdx);
  const card = pool[pick];
  // Shuffle hints so correct one is never in a predictable position
  return { ...card, hints: shuffle([...card.hints]) };
}


// ─── Home Button ─────────────────────────────────────────────────────────────
function HomeButton({ onHome }) {
  return (
    <button
      onClick={onHome}
      style={{
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: "4px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: 0.85,
      }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5z"/>
        <path d="M9 21V12h6v9"/>
      </svg>
    </button>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function FakeNewsGame() {
  const [phase, setPhase] = useState(PHASE.SPLASH);
  const [editorName, setEditorName] = useState("");
  const [playerCount, setPlayerCount] = useState(3);
  const [players, setPlayers] = useState([]); // [{name, role, score, guessedAs}]
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [nameInput, setNameInput] = useState("");
  const [difficulty, setDifficulty] = useState("EASY");
  const [card, setCard] = useState(null);
  const [cardError, setCardError] = useState(null);
  const [round, setRound] = useState(1);
  const [thinkerIndex, setThinkerIndex] = useState(0);
  const [allPlayers, setAllPlayers] = useState([]); // all players including editor, for rotation
  const [showRole, setShowRole] = useState(false);
  const [revealedPlayers, setRevealedPlayers] = useState([]);
  const [roundScores, setRoundScores] = useState({});

  // Home — reset to splash
  const goHome = () => {
    setPhase(PHASE.SPLASH);
    setEditorName("");
    setPlayerCount(3);
    setPlayers([]);
    setCurrentPlayerIndex(0);
    setNameInput("");
    setDifficulty("EASY");
    setCard(null);
    setRound(1);
    setRevealedPlayers([]);
    setRoundScores({});
    setShowRole(false);
  };

  // Get card instantly from bank when entering GENERATING phase
  useEffect(() => {
    if (phase !== PHASE.GENERATING) return;
    const c = getCard();
    setCard(c);
    setPhase(PHASE.ROUND2_INTRO);
  }, [phase]);

  // isMobile-friendly input focus
  const inputStyle = { ...S.input };

  // ── SPLASH ────────────────────────────────────────────────────────────────
  if (phase === PHASE.SPLASH) {
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.splashWrap}>
            <div style={S.splashLogo}>FAKE<br />NEWS</div>
            <div style={S.splashTagline}>"Don't believe everything you hear!"</div>
            <div style={S.splashDivider} />
            <button style={S.btnPrimary} onClick={() => setPhase(PHASE.EDITOR_SETUP)}>
              START GAME
            </button>
            <div style={S.spacer(12)} />
            <button style={S.btnSecondary} onClick={() => setPhase(PHASE.HOW_TO_PLAY)}>
              HOW TO PLAY
            </button>
          </div>
        </div>
      </>
    );
  }


  // ── HOW TO PLAY ───────────────────────────────────────────────────────────
  if (phase === PHASE.HOW_TO_PLAY) {
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.header}>
            <div>
              <div style={S.headerTitle}>FAKE NEWS</div>
              <div style={S.headerSub}>How To Play</div>
            </div>
          <HomeButton onHome={goHome} />
          </div>
          <div style={S.content}>
            <div style={S.headline}>The Roles</div>
            <div style={S.spacer(12)} />

            <div style={{ ...S.roleFakeNews, marginBottom: 12 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 22, letterSpacing: "0.06em", marginBottom: 6 }}>
                📰 THE EDITOR
              </div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 14, opacity: 0.9, lineHeight: 1.5 }}>
                Everyone knows who the Editor is. Your job is to figure out who's telling the truth and who's making it up.
              </div>
            </div>

            <div style={{ ...S.roleCredible, marginBottom: 12 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 22, letterSpacing: "0.06em", marginBottom: 6 }}>
                ✅ CREDIBLE SOURCE
              </div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 14, opacity: 0.9, lineHeight: 1.5 }}>
                You know the real meaning. Tell the truth convincingly — make sure the Editor believes you over the Fake News.
              </div>
            </div>

            <div style={{ background: "var(--grey-light)", borderLeft: "4px solid var(--grey-mid)", padding: "20px 20px", marginBottom: 12 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 22, letterSpacing: "0.06em", marginBottom: 6, color: "var(--black)" }}>
                🗞️ FAKE NEWS
              </div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--grey-dark)", lineHeight: 1.5 }}>
                You don't know the real meaning. Make something up and say it convincingly. Fool the Editor.
              </div>
            </div>

            <div style={S.divider} />
            <div style={S.headline}>How It Works</div>
            <div style={S.spacer(12)} />

            {[
              { n: "1", title: "Identity Pass", body: "The phone is passed to each player privately. Everyone receives their secret role." },
              { n: "2", title: "Pick a Difficulty", body: "The Editor picks Easy (with hints) or Hard (no hints). A mystery term is dealt from the deck." },
              { n: "3", title: "Info Pass", body: "The phone passes to each player privately. The Credible Source reads the real meaning. Fake News players think up their bluff." },
              { n: "4", title: "Make Your Case", body: "Players take turns explaining what the term means. The Credible Source tells the truth. Fake News players lie." },
              { n: "5", title: "Fact Check", body: "The Editor marks each player as Fake News or Credible Source, then hits Fact Check to reveal their identity." },
              { n: "6", title: "Score", body: "Editor gets 1pt per correct guess. Credible Source gets 1pt if correctly identified. Fake News gets 1pt if they fool the Editor." },
            ].map(({ n, title, body }) => (
              <div key={n} style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                <div style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 900,
                  fontSize: 24,
                  color: "var(--red)",
                  flexShrink: 0,
                  width: 24,
                  lineHeight: 1.2,
                }}>
                  {n}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, textTransform: "uppercase", letterSpacing: "0.04em", color: "var(--black)", marginBottom: 3 }}>{title}</div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--grey-dark)", lineHeight: 1.5 }}>{body}</div>
                </div>
              </div>
            ))}

            <div style={S.divider} />
            <button style={S.btnPrimary} onClick={() => setPhase(PHASE.SPLASH)}>
              GOT IT — LET'S PLAY
            </button>
            <div style={S.spacer(8)} />
          </div>
        </div>
      </>
    );
  }

  // ── EDITOR SETUP ──────────────────────────────────────────────────────────
  if (phase === PHASE.EDITOR_SETUP) {
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.header}>
            <div>
              <div style={S.headerTitle}>FAKE NEWS</div>
              <div style={S.headerSub}>Game Setup</div>
            </div>
          <HomeButton onHome={goHome} />
          </div>
          <div style={S.content}>
            <div style={S.headline}>You're the Editor.</div>
            <div style={{ ...S.body, marginTop: 8, marginBottom: 28 }}>
              Enter your name to get started.
            </div>

            <div style={S.label}>Your name</div>
            <div style={S.spacer(8)} />
            <input
              style={inputStyle}
              placeholder="Enter your name"
              value={editorName}
              onChange={e => setEditorName(e.target.value)}
              onFocus={e => e.target.style.borderColor = "var(--red)"}
              onBlur={e => e.target.style.borderColor = "#E0E0E0"}
            />

            <div style={S.spacer(24)} />
            <div style={S.label}>Number of other players</div>
            <div style={{ ...S.body, fontSize: 13, color: "var(--grey-mid)", marginTop: 4, marginBottom: 12 }}>
              Minimum 1 (you + 1), recommended 3+
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <button style={{ ...S.btnSecondary, width: 48, padding: "12px 0", fontSize: 24 }}
                onClick={() => setPlayerCount(Math.max(1, playerCount - 1))}>−</button>
              <div style={{ ...S.subheadline, fontSize: 40, flex: 1, textAlign: "center" }}>{playerCount}</div>
              <button style={{ ...S.btnSecondary, width: 48, padding: "12px 0", fontSize: 24 }}
                onClick={() => setPlayerCount(playerCount + 1)}>+</button>
            </div>

            <div style={S.spacer(32)} />
            <button
              style={{ ...S.btnPrimary, opacity: editorName.trim() ? 1 : 0.4 }}
              disabled={!editorName.trim()}
              onClick={() => {
                        setPhase(PHASE.ROUND1_INTRO);
              }}>
              CONTINUE
            </button>
          </div>
        </div>
      </>
    );
  }

  // ── ROUND 1 INTRO ────────────────────────────────────────────────────────
  if (phase === PHASE.ROUND1_INTRO) {
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.header}>
            <div>
              <div style={S.headerTitle}>FAKE NEWS</div>
              <div style={S.headerSub}>Round {round} — Identity Pass</div>
            </div>
          <HomeButton onHome={goHome} />
          </div>
          <div style={S.content}>
            <div style={S.card}>
              <div style={S.label}>Step 1 of 3</div>
              <div style={{ ...S.headline, marginTop: 8, fontSize: 28 }}>Identity Pass</div>
            </div>

            <div style={{ ...S.body, marginBottom: 16 }}>
              Pass the phone to each player <strong>one at a time</strong>. They'll enter their name and secretly receive their role.
            </div>
            <div style={{ ...S.body, marginBottom: 24 }}>
              Roles are assigned randomly. There is <strong>1 Credible Source</strong> and <strong>{playerCount} Fake News</strong>.
            </div>

            <div style={S.divider} />
            <div style={{ ...S.label, marginBottom: 16 }}>Starting with Player 1</div>

            <button style={S.btnPrimary} onClick={() => {
              // Assign roles
              const roles = assignRoles(playerCount);
              const newPlayers = roles.map((role, i) => ({
                id: i,
                name: "",
                role,
                score: 0,
                guessedAs: null,
              }));
              setPlayers(newPlayers);
              setCurrentPlayerIndex(0);
              setPhase(PHASE.ROUND1_PASS);
            }}>
              BEGIN IDENTITY PASS
            </button>
          </div>
        </div>
      </>
    );
  }

  // ── ROUND 1 PASS ─────────────────────────────────────────────────────────
  if (phase === PHASE.ROUND1_PASS) {
    const isLast = currentPlayerIndex >= playerCount;

    if (isLast) {
      // All players named, go to theme select
      return (
        <>
          <FontLoader />
          <div style={S.app}>
            <div style={S.header}>
              <div>
                <div style={S.headerTitle}>FAKE NEWS</div>
                <div style={S.headerSub}>Round {round} — Identity Pass Complete</div>
              </div>
            <HomeButton onHome={goHome} />
          </div>
            <div style={S.content}>
              <div style={S.headline}>All roles assigned.</div>
              <div style={{ ...S.body, marginTop: 12, marginBottom: 28 }}>
                Pass the phone back to <strong>{editorName}</strong> (The Editor).
              </div>

              <div style={S.card}>
                <div style={S.label}>Players this round</div>
                {players.map((p, i) => (
                  <div key={i} style={S.playerItem}>
                    <span style={{ ...S.subheadline, fontSize: 18 }}>{p.name || `Player ${i + 1}`}</span>
                    <span style={{ ...S.label, color: "var(--grey-mid)" }}>Role hidden</span>
                  </div>
                ))}
              </div>

              <div style={S.spacer(16)} />
              <button style={S.btnPrimary} onClick={() => setPhase(PHASE.THEME_SELECT)}>
                LET'S START →
              </button>
            </div>
          </div>
        </>
      );
    }

    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.header}>
            <div>
              <div style={S.headerTitle}>FAKE NEWS</div>
              <div style={S.headerSub}>Player {currentPlayerIndex + 1} of {playerCount}</div>
            </div>
          <HomeButton onHome={goHome} />
          </div>
          <div style={S.content}>
            {!showRole ? (
              <>
                <div style={S.headline}>Player {currentPlayerIndex + 1}</div>
                <div style={{ ...S.body, marginTop: 8, marginBottom: 28 }}>
                  Enter your name, then tap to see your secret role. <strong>Don't show anyone!</strong>
                </div>

                <div style={S.label}>Your name</div>
                <div style={S.spacer(8)} />
                <input
                  style={inputStyle}
                  placeholder="Enter your name"
                  value={nameInput}
                  onChange={e => setNameInput(e.target.value)}
                  onFocus={e => e.target.style.borderColor = "var(--red)"}
                  onBlur={e => e.target.style.borderColor = "#E0E0E0"}
                />

                <div style={S.spacer(24)} />
                <button
                  style={{ ...S.btnPrimary, opacity: nameInput.trim() ? 1 : 0.4 }}
                  disabled={!nameInput.trim()}
                  onClick={() => {
                    const updated = [...players];
                    updated[currentPlayerIndex] = { ...updated[currentPlayerIndex], name: nameInput.trim() };
                    setPlayers(updated);
                    setNameInput("");
                    setShowRole(true);
                  }}>
                  REVEAL MY ROLE
                </button>
              </>
            ) : (
              <>
                {players[currentPlayerIndex]?.role === "FAKE_NEWS" ? (
                  <div style={S.roleFakeNews}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>📰</div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 32, letterSpacing: "0.06em", marginBottom: 12 }}>
                      YOU'RE FAKE NEWS
                    </div>
                    <div style={{ fontFamily: "var(--font-body)", fontSize: 15, opacity: 0.9, lineHeight: 1.5 }}>
                      Make it believable.
                    </div>
                  </div>
                ) : (
                  <div style={S.roleCredible}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 28, letterSpacing: "0.04em", marginBottom: 12 }}>
                      YOU'RE THE ONLY<br />CREDIBLE SOURCE
                    </div>
                    <div style={{ fontFamily: "var(--font-body)", fontSize: 15, opacity: 0.9, lineHeight: 1.5 }}>
                      Tell the truth!
                    </div>
                  </div>
                )}

                <div style={S.spacer(24)} />
                <div style={{ ...S.body, fontSize: 13, color: "var(--grey-mid)", textAlign: "center", marginBottom: 20 }}>
                  Memorise your role, then pass the phone to the next player.
                </div>
                <button style={S.btnPrimary} onClick={() => {
                  setShowRole(false);
                  setCurrentPlayerIndex(currentPlayerIndex + 1);
                }}>
                  DONE — PASS THE PHONE
                </button>
              </>
            )}
          </div>
        </div>
      </>
    );
  }


  // ── DIFFICULTY SELECT ────────────────────────────────────────────────────
  if (phase === PHASE.THEME_SELECT) {
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.header}>
            <div>
              <div style={S.headerTitle}>FAKE NEWS</div>
              <div style={S.headerSub}>Round {round} — Editor's Choice</div>
            </div>
          <HomeButton onHome={goHome} />
          </div>
          <div style={S.content}>
            <div style={S.headline}>Pick your difficulty.</div>
            <div style={{ ...S.body, marginTop: 8, marginBottom: 28 }}>
              Easy mode gives bluffers category hints. Hard mode — you're on your own.
            </div>
            <div style={S.diffRow}>
              <button
                style={{ ...S.diffBtn, ...(difficulty === "EASY" ? S.diffBtnSelected : {}), padding: "24px 16px" }}
                onClick={() => setDifficulty("EASY")}>
                <div style={{ fontSize: 28, marginBottom: 6 }}>🟢</div>
                EASY<br />
                <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.8 }}>hints given</span>
              </button>
              <button
                style={{ ...S.diffBtn, ...(difficulty === "HARD" ? S.diffBtnSelected : {}), padding: "24px 16px" }}
                onClick={() => setDifficulty("HARD")}>
                <div style={{ fontSize: 28, marginBottom: 6 }}>🔴</div>
                HARD<br />
                <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.8 }}>no hints</span>
              </button>
            </div>
            <div style={S.spacer(32)} />
            <button style={S.btnPrimary} onClick={() => { setCardError(null); setPhase(PHASE.GENERATING); }}>
              DEAL A CARD
            </button>
            {cardError && <div style={{ ...S.body, color: "var(--red)", marginTop: 12, textAlign: "center" }}>{cardError}</div>}
          </div>
        </div>
      </>
    );
  }

  // GENERATING phase is instant (card bank) — renders briefly then auto-advances
  if (phase === PHASE.GENERATING) {
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={{ ...S.splashWrap, gap: 16 }}>
            <div style={{ ...S.subheadline, color: "var(--red)" }}>BREAKING</div>
            <div style={{ ...S.headline, textAlign: "center" }}>SOURCING<br />YOUR CARD...</div>
          </div>
        </div>
      </>
    );
  }

  // ── ROUND 2 INTRO ─────────────────────────────────────────────────────────
  if (phase === PHASE.ROUND2_INTRO) {
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.header}>
            <div>
              <div style={S.headerTitle}>FAKE NEWS</div>
              <div style={S.headerSub}>Round {round} — The Card</div>
            </div>
          <HomeButton onHome={goHome} />
          </div>
          <div style={S.content}>
            <div style={S.card}>
              <div style={S.label}>Today's term</div>
              <div style={{ ...S.headline, fontSize: 44, marginTop: 8, color: "var(--red)" }}>
                {card?.term}
              </div>
            </div>
            {difficulty === "EASY" && card?.hints && (
              <div style={S.cardWhite}>
                <div style={S.label}>Hints — it could be...</div>
                <div style={S.spacer(8)} />
                {card.hints.map((h, i) => (
                  <div key={i} style={{ ...S.body, paddingBottom: 6 }}>• {h}</div>
                ))}
              </div>
            )}
            {difficulty === "HARD" && (
              <div style={{ ...S.body, color: "var(--grey-mid)", fontStyle: "italic", marginBottom: 16 }}>
                Hard mode — no hints. Good luck.
              </div>
            )}
            <div style={S.divider} />
            <div style={{ ...S.body, marginBottom: 24 }}>
              Pass the phone to each player. The <strong>Credible Source</strong> will see the real meaning. Everyone else gets time to think of their bluff.
            </div>
            <button style={S.btnPrimary} onClick={() => { setCurrentPlayerIndex(0); setPhase(PHASE.ROUND2_PASS); }}>
              BEGIN INFO PASS
            </button>
            <div style={S.spacer(12)} />
            <button style={S.btnGhost} onClick={() => {
              const c = getCard();
              setCard(c);
            }}>
              DRAW ANOTHER CARD
            </button>
          </div>
        </div>
      </>
    );
  }

  // ── ROUND 2 PASS ──────────────────────────────────────────────────────────
  if (phase === PHASE.ROUND2_PASS) {
    const isLast = currentPlayerIndex >= players.length;
    if (isLast) {
      return (
        <>
          <FontLoader />
          <div style={S.app}>
            <div style={S.header}>
              <div>
                <div style={S.headerTitle}>FAKE NEWS</div>
                <div style={S.headerSub}>Round {round} — Game On</div>
              </div>
            <HomeButton onHome={goHome} />
          </div>
            <div style={S.content}>
              <div style={S.headline}>Everyone's ready.</div>
              <div style={{ ...S.body, marginTop: 12, marginBottom: 28 }}>
                Pass the phone back to <strong>{editorName}</strong>. The game begins now.
              </div>
              <div style={S.card}>
                <div style={S.label}>The term</div>
                <div style={{ ...S.headline, fontSize: 36, color: "var(--red)", marginTop: 4 }}>{card?.term}</div>
              </div>
              <div style={S.spacer(16)} />
              <button style={S.btnPrimary} onClick={() => {
                setRevealedPlayers([]);
                setRoundScores({});
                const reset = players.map(p => ({ ...p, guessedAs: null }));
                setPlayers(reset);
                setPhase(PHASE.ACTIVE);
              }}>
                START THE GAME →
              </button>
            </div>
          </div>
        </>
      );
    }
    const player = players[currentPlayerIndex];
    const isSource = player?.role === "CREDIBLE_SOURCE";
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.header}>
            <div>
              <div style={S.headerTitle}>FAKE NEWS</div>
              <div style={S.headerSub}>{player?.name} — Info Pass</div>
            </div>
          <HomeButton onHome={goHome} />
          </div>
          <div style={S.content}>
            {!showRole ? (
              <>
                <div style={S.headline}>Hey {player?.name}.</div>
                <div style={{ ...S.body, marginTop: 8, marginBottom: 24 }}>
                  Tap below to see your info. <strong>Don't show anyone!</strong>
                </div>
                <div style={S.card}>
                  <div style={S.label}>The term</div>
                  <div style={{ ...S.headline, fontSize: 36, color: "var(--red)", marginTop: 4 }}>{card?.term}</div>
                  {difficulty === "EASY" && card?.hints && (
                    <>
                      <div style={{ ...S.divider, margin: "12px 0" }} />
                      <div style={S.label}>Hints</div>
                      {card.hints.map((h, i) => (
                        <div key={i} style={{ ...S.body, fontSize: 13, paddingTop: 4 }}>• {h}</div>
                      ))}
                    </>
                  )}
                </div>
                <button style={S.btnPrimary} onClick={() => setShowRole(true)}>
                  SEE MY INFO
                </button>
              </>
            ) : (
              <>
                {isSource ? (
                  <div style={S.roleCredible}>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 14, letterSpacing: "0.14em", opacity: 0.7, marginBottom: 8 }}>
                      CREDIBLE SOURCE — REAL MEANING
                    </div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 28, marginBottom: 16 }}>
                      {card?.term}
                    </div>
                    <div style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.6, opacity: 0.9 }}>
                      {card?.real_meaning}
                    </div>
                  </div>
                ) : (
                  <div style={S.roleFakeNews}>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 14, letterSpacing: "0.14em", opacity: 0.7, marginBottom: 8 }}>
                      FAKE NEWS — THINK OF YOUR BLUFF
                    </div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 28, marginBottom: 12 }}>
                      {card?.term}
                    </div>
                    <div style={{ fontFamily: "var(--font-body)", fontSize: 14, opacity: 0.85, lineHeight: 1.5 }}>
                      Make something believable. You have 20 seconds.
                    </div>
                  </div>
                )}
                <div style={S.spacer(20)} />
                <Countdown seconds={20} onDone={() => { setShowRole(false); setCurrentPlayerIndex(currentPlayerIndex + 1); }} />
                <button style={{ ...S.btnGhost, width: "100%", marginTop: 12 }} onClick={() => { setShowRole(false); setCurrentPlayerIndex(currentPlayerIndex + 1); }}>
                  I'M DONE — PASS THE PHONE
                </button>
              </>
            )}
          </div>
        </div>
      </>
    );
  }

  // ── ACTIVE PHASE ──────────────────────────────────────────────────────────
  if (phase === PHASE.ACTIVE) {
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.header}>
            <div>
              <div style={S.headerTitle}>FAKE NEWS</div>
              <div style={S.headerSub}>{editorName} — The Editor</div>
            </div>
          <HomeButton onHome={goHome} />
          </div>
          <div style={S.breakingBar}>
            <span style={S.breakingLabel}>BREAKING</span>
            <span style={S.breakingText}>The term is: {card?.term} — who's telling the truth?</span>
          </div>
          <div style={S.content}>
            <div style={{ marginBottom: 16 }}>
              <div style={S.subheadline}>Players</div>
            </div>
            {players.map((p) => {
              const isRevealed = revealedPlayers.includes(p.id);
              const guess = p.guessedAs;
              return (
                <div key={p.id} style={{ ...S.activePlayer, borderLeft: "4px solid var(--red)" }}>
                  <div>
                    <div style={S.activePlayerName}>{p.name}</div>
                    {isRevealed && (
                      <div style={{ ...S.label, fontSize: 11, color: p.role === "CREDIBLE_SOURCE" ? "var(--black)" : "var(--red)", marginTop: 2 }}>
                        {p.role === "CREDIBLE_SOURCE" ? "✅ CREDIBLE SOURCE" : "📰 FAKE NEWS"}
                      </div>
                    )}
                    {!isRevealed && guess && (
                      <div style={{ ...S.label, fontSize: 10, color: guess === "CREDIBLE_SOURCE" ? "var(--black)" : "var(--red)", marginTop: 2 }}>
                        GUESSED: {guess === "CREDIBLE_SOURCE" ? "SOURCE" : "FAKE NEWS"}
                      </div>
                    )}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
                    {!isRevealed && (
                      <>
                        <button
                          style={{ padding: "5px 10px", background: guess === "FAKE_NEWS" ? "var(--red)" : "var(--grey-light)", color: guess === "FAKE_NEWS" ? "var(--white)" : "var(--grey-dark)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: "0.06em", border: "none", cursor: "pointer", textTransform: "uppercase" }}
                          onClick={() => { const u = players.map(pl => pl.id === p.id ? { ...pl, guessedAs: pl.guessedAs === "FAKE_NEWS" ? null : "FAKE_NEWS" } : pl); setPlayers(u); }}>
                          FAKE
                        </button>
                        <button
                          style={{ padding: "5px 10px", background: guess === "CREDIBLE_SOURCE" ? "var(--black)" : "var(--grey-light)", color: guess === "CREDIBLE_SOURCE" ? "var(--white)" : "var(--grey-dark)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: "0.06em", border: "none", cursor: "pointer", textTransform: "uppercase" }}
                          onClick={() => { const u = players.map(pl => pl.id === p.id ? { ...pl, guessedAs: pl.guessedAs === "CREDIBLE_SOURCE" ? null : "CREDIBLE_SOURCE" } : pl); setPlayers(u); }}>
                          SOURCE
                        </button>
                        <button
                          style={{ ...S.factCheckBtn, ...(!guess ? { opacity: 0, pointerEvents: "none" } : {}) }}
                          disabled={!guess}
                          onClick={() => {
                            const newRevealed = [...revealedPlayers, p.id];
                            setRevealedPlayers(newRevealed);
                            const editorGuessed = p.guessedAs === p.role;
                            const scores = { ...roundScores };
                            if (editorGuessed) {
                              scores[editorName] = (scores[editorName] || 0) + 1;
                              if (p.role === "CREDIBLE_SOURCE") scores[p.name] = (scores[p.name] || 0) + 1;
                            } else {
                              scores[p.name] = (scores[p.name] || 0) + 1;
                            }
                            setRoundScores(scores);
                          }}>
                          FACT CHECK
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
            <div style={S.spacer(16)} />
            {players.some(p => p.role === "CREDIBLE_SOURCE" && revealedPlayers.includes(p.id)) ? (
              <div style={{ ...S.cardWhite, borderLeft: "4px solid var(--black)" }}>
                <div style={S.label}>✅ Credible Source Revealed — Real Meaning</div>
                <div style={{ ...S.headline, fontSize: 24, color: "var(--red)", marginTop: 4 }}>{card?.term}</div>
                <div style={{ ...S.body, marginTop: 8 }}>{card?.real_meaning}</div>
              </div>
            ) : (
              <div style={{ ...S.body, fontSize: 13, color: "var(--grey-mid)", fontStyle: "italic", textAlign: "center", padding: "8px 0" }}>
                Real meaning reveals once the Credible Source is fact-checked.
              </div>
            )}
            <div style={S.spacer(12)} />
            {players.every(p => revealedPlayers.includes(p.id)) && (
              <button style={S.btnPrimary} onClick={() => setPhase(PHASE.ROUND_END)}>
                CHECK SCORE
              </button>
            )}
          </div>
        </div>
      </>
    );
  }

  // ── ROUND END ─────────────────────────────────────────────────────────────
  if (phase === PHASE.ROUND_END) {
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.header}>
            <div>
              <div style={S.headerTitle}>FAKE NEWS</div>
              <div style={S.headerSub}>Round {round} — Results</div>
            </div>
          <HomeButton onHome={goHome} />
          </div>
          <div style={S.content}>
            <div style={S.headline}>Round {round} over.</div>
            <div style={{ ...S.body, marginTop: 8, marginBottom: 20 }}>The truth is out. Here's what happened.</div>
            <div style={S.card}>
              <div style={S.label}>The term was</div>
              <div style={{ ...S.headline, fontSize: 36, color: "var(--red)", marginTop: 4 }}>{card?.term}</div>
              <div style={{ ...S.body, marginTop: 8 }}>{card?.real_meaning}</div>
            </div>
            <div style={S.spacer(16)} />
            <div style={S.subheadline}>Round scores</div>
            <div style={S.spacer(8)} />
            <div style={S.scoreRow}>
              <div>
                <div style={{ ...S.subheadline, fontSize: 16 }}>{editorName}</div>
                <div style={{ ...S.label, color: "var(--grey-mid)" }}>The Editor</div>
              </div>
              <div style={{ ...S.headline, color: "var(--red)", fontSize: 32 }}>+{roundScores[editorName] || 0}</div>
            </div>
            {players.map((p, i) => (
              <div key={i} style={S.scoreRow}>
                <div>
                  <div style={{ ...S.subheadline, fontSize: 16 }}>{p.name}</div>
                  <div style={{ ...S.label, color: p.role === "CREDIBLE_SOURCE" ? "var(--black)" : "var(--red)" }}>
                    {p.role === "CREDIBLE_SOURCE" ? "✅ Credible Source" : "📰 Fake News"}
                  </div>
                </div>
                <div style={{ ...S.headline, color: "var(--red)", fontSize: 32 }}>+{roundScores[p.name] || 0}</div>
              </div>
            ))}
            <div style={S.spacer(24)} />
            <button style={S.btnPrimary} onClick={() => setPhase(PHASE.FINAL_SCORES)}>
              SEE LEADERBOARD
            </button>
          </div>
        </div>
      </>
    );
  }

  // ── FINAL SCORES ──────────────────────────────────────────────────────────
  if (phase === PHASE.FINAL_SCORES) {
    const allScores = [
      { name: editorName, score: roundScores[editorName] || 0 },
      ...players.map(p => ({ name: p.name, score: roundScores[p.name] || 0 })),
    ].sort((a, b) => b.score - a.score);
    return (
      <>
        <FontLoader />
        <div style={S.app}>
          <div style={S.header}>
            <div>
              <div style={S.headerTitle}>FAKE NEWS</div>
              <div style={S.headerSub}>Leaderboard</div>
            </div>
          <HomeButton onHome={goHome} />
          </div>
          <div style={S.content}>
            <div style={S.headline}>The truth is out.</div>
            <div style={{ ...S.body, marginTop: 4, marginBottom: 24, fontStyle: "italic", color: "var(--grey-mid)" }}>Finally.</div>
            {allScores.map((s, i) => (
              <div key={i} style={{ ...S.scoreRow, borderBottom: i === 0 ? "3px solid var(--red)" : "1px solid #F0F0F0", paddingBottom: i === 0 ? 20 : 16, marginBottom: i === 0 ? 8 : 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 24, color: i === 0 ? "var(--red)" : "var(--grey-mid)", width: 28 }}>{i + 1}</div>
                  <div style={{ ...S.subheadline, fontSize: i === 0 ? 22 : 18 }}>{s.name}</div>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: i === 0 ? 40 : 28, color: "var(--red)" }}>{s.score}</div>
              </div>
            ))}
            <div style={S.spacer(32)} />
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <button style={S.btnPrimary} onClick={() => {
                setRound(round + 1);
                setCard(null);
                setCurrentPlayerIndex(0);
                setShowRole(false);
                setNameInput("");
                setPlayers([]);
                setRevealedPlayers([]);
                setPhase(PHASE.EDITOR_SETUP);
              }}>
                NEXT ROUND →
              </button>
              <button style={S.btnSecondary} onClick={() => {
                setPhase(PHASE.SPLASH);
                setEditorName("");
                setPlayerCount(3);
                setPlayers([]);
                setCurrentPlayerIndex(0);
                setNameInput("");
                setDifficulty("EASY");
                setCard(null);
                setRound(1);
                setRevealedPlayers([]);
                setRoundScores({});
                setShowRole(false);
              }}>
                END GAME
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return null;
}
