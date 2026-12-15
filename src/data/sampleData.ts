import type { AnalogyItem, DramaStory, GameScheduleItem, LearningModule, Team } from '../types/nfl';
import { LESSONS } from './lessonsData';

export const SAMPLE_DATA_DISCLAIMER =
  'Sample editorial preview data — live NFL news, schedules, and scores are not connected in this phase.';

export const LEARNING_MODULES: LearningModule[] = LESSONS.map((lesson) => ({
  id: lesson.id,
  slug: lesson.slug,
  title: lesson.title,
  subtitle: lesson.shortDescription,
  lessonsCount: 1,
  estimatedMinutes: lesson.readTimeMinutes,
}));

export const SAMPLE_STORIES: DramaStory[] = [
  {
    id: 'sample-story-1',
    slug: 'midseason-trade-ripple',
    kicker: 'Sample Storyline · League Watch',
    title: 'How One Deadline Trade Reshapes a Playoff Race',
    deck: 'Sample preview of editorial storyline briefings covering cap space, locker-room chemistry, and championship windows.',
    publishedLabel: 'Sample Editorial Preview',
    readTime: '3 min read',
    isSampleData: true,
  },
  {
    id: 'sample-story-2',
    slug: 'division-rivalry-check',
    kicker: 'Sample Storyline · Rivalries',
    title: 'Inside the AFC North: Why Every Sunday Feels Personal',
    deck: 'Sample preview unpacking historic grudges, defensive identities, and cold-weather stakes.',
    publishedLabel: 'Sample Editorial Preview',
    readTime: '4 min read',
    isSampleData: true,
  },
];

export const SAMPLE_ANALOGIES: AnalogyItem[] = [
  {
    id: 'blitz',
    concept: 'The Blitz',
    headline: 'A Blitz is...',
    analogy: 'Like a group project where everyone suddenly shows up at your desk at once.',
  },
  {
    id: 'play-action',
    concept: 'Play-Action Pass',
    headline: 'Play-Action is...',
    analogy: 'Reaching for the check with full intention of letting someone else grab their wallet first.',
  },
];

export const SAMPLE_GAMES: GameScheduleItem[] = [
  {
    id: 'sample-game-1',
    weekLabel: 'Sample Schedule Preview',
    dateLabel: 'Sunday Slate',
    timeLabel: '4:25 PM ET',
    awayTeamCode: 'BUF',
    homeTeamCode: 'KC',
    status: 'Sample Preview',
    isSampleData: true,
  },
  {
    id: 'sample-game-2',
    weekLabel: 'Sample Schedule Preview',
    dateLabel: 'Sunday Night',
    timeLabel: '8:20 PM ET',
    awayTeamCode: 'SF',
    homeTeamCode: 'PHI',
    status: 'Sample Preview',
    isSampleData: true,
  },
];

export const NFL_TEAMS: Team[] = [
  { code: 'ARI', city: 'Arizona', name: 'Cardinals', conference: 'NFC', division: 'West', monogramBg: '#F4EAE8', monogramInk: '#6B1D28', editorialNote: 'Desert speed and a rebuilding young core.' },
  { code: 'ATL', city: 'Atlanta', name: 'Falcons', conference: 'NFC', division: 'South', monogramBg: '#F4EAE8', monogramInk: '#5B1822', editorialNote: 'Explosive skill talent in the heart of the South.' },
  { code: 'BAL', city: 'Baltimore', name: 'Ravens', conference: 'AFC', division: 'North', monogramBg: '#ECE8F0', monogramInk: '#2D2040', editorialNote: 'Physical defense paired with electric quarterback play.' },
  { code: 'BUF', city: 'Buffalo', name: 'Bills', conference: 'AFC', division: 'East', monogramBg: '#EAEEF2', monogramInk: '#1F3A5F', editorialNote: 'Relentless AFC contender fueled by fiercely loyal fans.' },
  { code: 'CAR', city: 'Carolina', name: 'Panthers', conference: 'NFC', division: 'South', monogramBg: '#E9EFF2', monogramInk: '#1E465C', editorialNote: 'Young franchise working to reclaim its defensive edge.' },
  { code: 'CHI', city: 'Chicago', name: 'Bears', conference: 'NFC', division: 'North', monogramBg: '#EAECEF', monogramInk: '#1D293B', editorialNote: 'Historic Midwest grit meets a new offensive chapter.' },
  { code: 'CIN', city: 'Cincinnati', name: 'Bengals', conference: 'AFC', division: 'North', monogramBg: '#F5ECE8', monogramInk: '#8A3B1E', editorialNote: 'High-wire passing attack with bold primetime poise.' },
  { code: 'CLE', city: 'Cleveland', name: 'Browns', conference: 'AFC', division: 'North', monogramBg: '#F2EBE7', monogramInk: '#4A2C21', editorialNote: 'Hard-nosed Lake Erie football built on defense.' },
  { code: 'DAL', city: 'Dallas', name: 'Cowboys', conference: 'NFC', division: 'East', monogramBg: '#EAECEF', monogramInk: '#1C2B45', editorialNote: 'Perennial spotlight franchise with unmatched league drama.' },
  { code: 'DEN', city: 'Denver', name: 'Broncos', conference: 'AFC', division: 'West', monogramBg: '#F4ECE7', monogramInk: '#7B341E', editorialNote: 'Mile-high defense and disciplined sideline leadership.' },
  { code: 'DET', city: 'Detroit', name: 'Lions', conference: 'NFC', division: 'North', monogramBg: '#E9EEF3', monogramInk: '#1D446B', editorialNote: 'Fearless fourth-down culture and Motor City revival.' },
  { code: 'GB', city: 'Green Bay', name: 'Packers', conference: 'NFC', division: 'North', monogramBg: '#ECEEE7', monogramInk: '#28422C', editorialNote: 'Community-owned heritage with frozen-tundra tradition.' },
  { code: 'HOU', city: 'Houston', name: 'Texans', conference: 'AFC', division: 'South', monogramBg: '#EAECEF', monogramInk: '#1D2C3E', editorialNote: 'Rising AFC South contender with poised young stars.' },
  { code: 'IND', city: 'Indianapolis', name: 'Colts', conference: 'AFC', division: 'South', monogramBg: '#EAEFF4', monogramInk: '#1F3E64', editorialNote: 'Classic dome speed and balanced Midwest poise.' },
  { code: 'JAX', city: 'Jacksonville', name: 'Jaguars', conference: 'AFC', division: 'South', monogramBg: '#E9F0EF', monogramInk: '#1E4A4B', editorialNote: 'Bold coastal flair chasing consistency in the AFC.' },
  { code: 'KC', city: 'Kansas City', name: 'Chiefs', conference: 'AFC', division: 'West', monogramBg: '#F5E9E8', monogramInk: '#6E1922', editorialNote: 'Modern dynasty defined by creativity and late-game magic.' },
  { code: 'LV', city: 'Las Vegas', name: 'Raiders', conference: 'AFC', division: 'West', monogramBg: '#ECEBEA', monogramInk: '#262322', editorialNote: 'Iconic silver-and-black mystique under desert lights.' },
  { code: 'LAC', city: 'Los Angeles', name: 'Chargers', conference: 'AFC', division: 'West', monogramBg: '#EAF0F4', monogramInk: '#1F4B6E', editorialNote: 'West Coast polish searching for a breakthrough run.' },
  { code: 'LAR', city: 'Los Angeles', name: 'Rams', conference: 'NFC', division: 'West', monogramBg: '#EBEFF4', monogramInk: '#233D6B', editorialNote: 'Hollywood sheen paired with inventive offensive scheming.' },
  { code: 'MIA', city: 'Miami', name: 'Dolphins', conference: 'AFC', division: 'East', monogramBg: '#E9F1F0', monogramInk: '#1C5353', editorialNote: 'Track-meet speed thriving under South Florida sun.' },
  { code: 'MIN', city: 'Minnesota', name: 'Vikings', conference: 'NFC', division: 'North', monogramBg: '#EDEAF2', monogramInk: '#3E275B', editorialNote: 'Dramatic finishes and vibrant purple-and-gold pride.' },
  { code: 'NE', city: 'New England', name: 'Patriots', conference: 'AFC', division: 'East', monogramBg: '#EAECEF', monogramInk: '#1D2D48', editorialNote: 'Storied New England standard entering a fresh era.' },
  { code: 'NO', city: 'New Orleans', name: 'Saints', conference: 'NFC', division: 'South', monogramBg: '#F2EFE6', monogramInk: '#5B4922', editorialNote: 'Superdome rhythm and unmistakable Louisiana soul.' },
  { code: 'NYG', city: 'New York', name: 'Giants', conference: 'NFC', division: 'East', monogramBg: '#EAECEF', monogramInk: '#1E2F57', editorialNote: 'Old-guard NFC East lineage with big-stage history.' },
  { code: 'NYJ', city: 'New York', name: 'Jets', conference: 'AFC', division: 'East', monogramBg: '#EAEFE9', monogramInk: '#204231', editorialNote: 'Relentless New York spotlight and defensive pride.' },
  { code: 'PHI', city: 'Philadelphia', name: 'Eagles', conference: 'NFC', division: 'East', monogramBg: '#E9EFEF', monogramInk: '#1E4244', editorialNote: 'Trench dominance, bold strategy, and unmatched passion.' },
  { code: 'PIT', city: 'Pittsburgh', name: 'Steelers', conference: 'AFC', division: 'North', monogramBg: '#F2EFE7', monogramInk: '#332C1E', editorialNote: 'Six-time champions rooted in steel-town toughness.' },
  { code: 'SF', city: 'San Francisco', name: '49ers', conference: 'NFC', division: 'West', monogramBg: '#F4EAE8', monogramInk: '#6B1F23', editorialNote: 'West Coast elegance built on precision and star power.' },
  { code: 'SEA', city: 'Seattle', name: 'Seahawks', conference: 'NFC', division: 'West', monogramBg: '#EAEFF2', monogramInk: '#1F3A4D', editorialNote: 'Pacific Northwest noise and fearless big-play flair.' },
  { code: 'TB', city: 'Tampa Bay', name: 'Buccaneers', conference: 'NFC', division: 'South', monogramBg: '#F3EAE8', monogramInk: '#6B2127', editorialNote: 'Gulf Coast resilience with recent championship pedigree.' },
  { code: 'TEN', city: 'Tennessee', name: 'Titans', conference: 'AFC', division: 'South', monogramBg: '#EAEFF3', monogramInk: '#203B5A', editorialNote: 'Nashville grit forged in physical, downhill football.' },
  { code: 'WAS', city: 'Washington', name: 'Commanders', conference: 'NFC', division: 'East', monogramBg: '#F3EAEB', monogramInk: '#5B1822', editorialNote: 'Capital City tradition energized by a new wave.' },
];
