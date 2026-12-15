export interface TeamTilePalette {
  bg: string;
  swooshPrimary: string;
  swooshAccent: string;
  ink: string;
}

export interface TeamIdentityFact {
  rivalry: string;
  personality: string;
}

export const TEAM_TILE_PALETTES: Record<string, TeamTilePalette> = {
  ARI: { bg: '#97233F', swooshPrimary: '#FFFFFF', swooshAccent: '#FFB612', ink: '#FAF6F0' },
  ATL: { bg: '#1D1919', swooshPrimary: '#D91E36', swooshAccent: '#D9D9D9', ink: '#FAF6F0' },
  BAL: { bg: '#2B1B54', swooshPrimary: '#D4A024', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  BUF: { bg: '#0A3B8C', swooshPrimary: '#E31837', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  CAR: { bg: '#0085CA', swooshPrimary: '#101820', swooshAccent: '#BFC0BF', ink: '#FAF6F0' },
  CHI: { bg: '#0E1E32', swooshPrimary: '#E65322', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  CIN: { bg: '#EA5114', swooshPrimary: '#151211', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  CLE: { bg: '#472210', swooshPrimary: '#F36222', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  DAL: { bg: '#13294B', swooshPrimary: '#94A0B0', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  DEN: { bg: '#EA5917', swooshPrimary: '#0D2240', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  DET: { bg: '#0E6FB5', swooshPrimary: '#C0C7CF', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  GB: { bg: '#24412B', swooshPrimary: '#F4B928', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  HOU: { bg: '#0C223B', swooshPrimary: '#C81E37', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  IND: { bg: '#0E417C', swooshPrimary: '#FFFFFF', swooshAccent: '#A5ACAF', ink: '#FAF6F0' },
  JAX: { bg: '#006A78', swooshPrimary: '#D4A13E', swooshAccent: '#101820', ink: '#FAF6F0' },
  KC: { bg: '#CA1E34', swooshPrimary: '#F5B82E', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  LV: { bg: '#232325', swooshPrimary: '#B8BDC2', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  LAC: { bg: '#0A7DC2', swooshPrimary: '#FFC20E', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  LAR: { bg: '#0C3D8E', swooshPrimary: '#FFD100', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  MIA: { bg: '#008B94', swooshPrimary: '#F26A21', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  MIN: { bg: '#4E2683', swooshPrimary: '#FFC62F', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  NE: { bg: '#0B2340', swooshPrimary: '#D91D37', swooshAccent: '#B0B7BC', ink: '#FAF6F0' },
  NO: { bg: '#D2BC84', swooshPrimary: '#1A1714', swooshAccent: '#FFFFFF', ink: '#1E1612' },
  NYG: { bg: '#0D2D6E', swooshPrimary: '#D22238', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  NYJ: { bg: '#15543E', swooshPrimary: '#FFFFFF', swooshAccent: '#869F93', ink: '#FAF6F0' },
  PHI: { bg: '#044C54', swooshPrimary: '#B8C2C4', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  PIT: { bg: '#1B1918', swooshPrimary: '#FFB612', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  SEA: { bg: '#0E2440', swooshPrimary: '#69BE28', swooshAccent: '#A5ACAF', ink: '#FAF6F0' },
  SF: { bg: '#AD181E', swooshPrimary: '#CBB17A', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
  TB: { bg: '#B41A23', swooshPrimary: '#524B47', swooshAccent: '#FF7900', ink: '#FAF6F0' },
  TEN: { bg: '#4F91D2', swooshPrimary: '#0E2444', swooshAccent: '#D41E36', ink: '#FAF6F0' },
  WAS: { bg: '#5C1420', swooshPrimary: '#FFB612', swooshAccent: '#FFFFFF', ink: '#FAF6F0' },
};

export const TEAM_IDENTITY_FACTS: Record<string, TeamIdentityFact> = {
  ARI: {
    rivalry: 'Faces NFC West powerhouses San Francisco, Seattle, and Los Angeles six times a year.',
    personality: 'Charter franchise dating back to 1898 with sun-soaked desert stadium energy.',
  },
  ATL: {
    rivalry: 'Shares one of the South’s loudest division rivalries with the New Orleans Saints.',
    personality: 'Fast-paced indoor turf club representing Atlanta’s music and sports culture.',
  },
  BAL: {
    rivalry: 'Baltimore vs. Pittsburgh is widely considered the hardest-hitting rivalry in modern football.',
    personality: 'Famous for swaggering defense, purple pride, and relentless physicality.',
  },
  BUF: {
    rivalry: 'Longtime AFC East battles with Miami and New England fuel snow-globe Sundays.',
    personality: 'Bills Mafia is known league-wide for charitable rallies and fearless winter tailgates.',
  },
  CAR: {
    rivalry: 'Clashes fiercely in the NFC South against Atlanta, New Orleans, and Tampa Bay.',
    personality: 'Keep Pounding rally cry reflects a resilient two-state Carolina fanbase.',
  },
  CHI: {
    rivalry: 'Bears vs. Packers is the oldest rivalry in NFL history, dating back to 1921.',
    personality: 'Soldier Field tradition built on classic defense and loyal Midwest pride.',
  },
  CIN: {
    rivalry: 'State-of-Ohio rivalry against the Cleveland Browns and fierce games with Baltimore.',
    personality: 'Distinctive tiger-striped helmets and vibrant Jungle home atmosphere.',
  },
  CLE: {
    rivalry: 'Shares historic AFC North roots and decades of tension with Pittsburgh and Cincinnati.',
    personality: 'Dawg Pound devotion along Lake Erie where fans stick through every era.',
  },
  DAL: {
    rivalry: 'Decades of heated primetime clashes with Philadelphia, Washington, and New York.',
    personality: 'Thanksgiving Day staple with unmatched national spotlight and star-spangled flair.',
  },
  DEN: {
    rivalry: 'Longtime AFC West rivalry against Las Vegas and Kansas City in high-altitude air.',
    personality: 'Mile High home field where visiting kickers and offenses feel the thin mountain air.',
  },
  DET: {
    rivalry: 'Classic Black-and-Blue NFC North matchups with Green Bay, Chicago, and Minnesota.',
    personality: 'Motor City grit, bold fourth-down aggression, and annual Thanksgiving tradition.',
  },
  GB: {
    rivalry: 'Centuries-long NFC North battles led by the iconic Chicago Bears rivalry.',
    personality: 'The NFL’s only publicly owned team, rooted in small-town Wisconsin heritage.',
  },
  HOU: {
    rivalry: 'Young, fast-rising AFC South rivalry battles with Indianapolis, Jacksonville, and Tennessee.',
    personality: 'Houston’s modern franchise proud of bull-headed toughness and H-Town style.',
  },
  IND: {
    rivalry: 'Square off annually in tight AFC South races against Houston, Tennessee, and Jacksonville.',
    personality: 'Crisp horseshoe tradition inside downtown Indianapolis.',
  },
  JAX: {
    rivalry: 'Duval energy brings edge to AFC South clashes with Tennessee and Houston.',
    personality: 'Bold teal coastal identity and the league’s most frequent London home presence.',
  },
  KC: {
    rivalry: 'Decades-old AFC West feud with the Raiders dating back to the 1960 AFL.',
    personality: 'Arrowhead Stadium routinely sets Guinness records for outdoor crowd noise.',
  },
  LV: {
    rivalry: 'Fierce historic AFC West rivalry with Kansas City and Denver.',
    personality: 'Outlaw Silver-and-Black aesthetic, unmistakable anywhere on Earth.',
  },
  LAC: {
    rivalry: 'High-scoring AFC West showdowns against Kansas City, Denver, and Las Vegas.',
    personality: 'Powder-blue uniforms widely praised as some of the sharpest in football.',
  },
  LAR: {
    rivalry: 'West Coast NFC West rivalry against the San Francisco 49ers spans more than 70 years.',
    personality: 'Bright California horns and inventive offensive play-calling.',
  },
  MIA: {
    rivalry: 'Warm-weather vs. cold-weather AFC East contrast against Buffalo, New England, and New York.',
    personality: 'Home to the NFL’s only undefeated season (1972) and sun-drenched teal style.',
  },
  MIN: {
    rivalry: 'Border-battle NFC North rivalry against Green Bay always brings peak drama.',
    personality: 'Famous for the echoing Skol chant and dramatic late-game finishes.',
  },
  NE: {
    rivalry: 'Storied AFC East battles against the New York Jets, Buffalo, and Miami.',
    personality: 'Six-time Super Bowl era forged precision and coastal New England resolve.',
  },
  NO: {
    rivalry: 'Passionate NFC South rivalry against Atlanta known for dramatic upsets.',
    personality: 'Brass-band Who Dat culture turning every home game into a New Orleans celebration.',
  },
  NYG: {
    rivalry: 'Original NFC East rivalry with Dallas, Philadelphia, and Washington.',
    personality: 'Founded in 1925 with a legacy of rugged defense and improbable championship runs.',
  },
  NYJ: {
    rivalry: 'Divisional AFC East friction against New England and crosstown NYC buzz.',
    personality: 'Loud J-E-T-S chants and fearless under-the-lights New York energy.',
  },
  PHI: {
    rivalry: 'Dallas vs. Philadelphia defines one of the most intense rivalries in American sports.',
    personality: 'Fly Eagles Fly passion and powerhouse offensive and defensive lines.',
  },
  PIT: {
    rivalry: 'AFC North rivalry with Baltimore turns every snap into a heavyweight bout.',
    personality: 'Famous Terrible Towels and the only logo worn on just one side of the helmet.',
  },
  SEA: {
    rivalry: 'Physical NFC West battles with San Francisco and Los Angeles.',
    personality: 'The 12s fan movement turns Lumen Field into a seismic wall of noise.',
  },
  SF: {
    rivalry: 'Classic West Coast feuds with the Rams and Seahawks, plus historic Cowboys clashes.',
    personality: 'Gold-rush championship lineage defined by disciplined offensive artistry.',
  },
  TB: {
    rivalry: 'Gritty NFC South division duels with New Orleans, Atlanta, and Carolina.',
    personality: 'Iconic pirate ship inside Raymond James Stadium firing cannons after every score.',
  },
  TEN: {
    rivalry: 'Hard-nosed AFC South battles against Jacksonville, Houston, and Indianapolis.',
    personality: 'Nashville two-tone blue pride embracing smashmouth running heritage.',
  },
  WAS: {
    rivalry: 'One of the league’s oldest NFC East rivalries against Dallas, New York, and Philadelphia.',
    personality: 'Deep D.C. football history backed by devoted burgundy-and-gold supporters.',
  },
};
