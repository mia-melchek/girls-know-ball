import dramaSilhouetteImg from '../assets/images/drama_silhouette_spotlight_1794673788830.jpg';
import dramaStadiumLightsImg from '../assets/images/drama_stadium_lights_hero_1794673753695.jpg';
import gameDayTurfImg from '../assets/images/gameday_turf_dusk_hero_1794673789190.jpg';
import helmetCloseupImg from '../assets/images/helmet_editorial_closeup_1794673754233.jpg';
import learnScarfFootballImg from '../assets/images/learn_football_scarf_hero_1794673751902.jpg';
import playbookSketchImg from '../assets/images/playbook_sketch_banner_1794673753324.jpg';

export const EDITORIAL_IMAGES = {
  learnHero: learnScarfFootballImg,
  playbookSketch: playbookSketchImg,
  dramaHero: dramaStadiumLightsImg,
  dramaSpotlight: dramaSilhouetteImg,
  helmetCloseup: helmetCloseupImg,
  gameDayTurf: gameDayTurfImg,
} as const;

export type DramaCategory = 'Trades' | 'Rivalries' | 'Contracts' | 'Player Moves';

export interface CuratedDramaStory {
  id: string;
  category: DramaCategory;
  kicker: string;
  title: string;
  deck: string;
  takeaway: string;
  whyItMatters: string;
  teamsInvolved: string[];
  readTime: string;
  image: string;
  imageAlt: string;
}

export const CURATED_DRAMA_STORIES: CuratedDramaStory[] = [
  {
    id: 'sample-story-1',
    category: 'Trades',
    kicker: 'Sample Editorial · The Big Story',
    title: 'The Trade That Shook the League',
    deck: 'How a single deadline move reshapes salary-cap flexibility, locker-room chemistry, and an entire conference playoff picture.',
    takeaway:
      'When an all-in contender deals future draft picks for a proven star, they are betting that their championship window is right now.',
    whyItMatters:
      'Understanding why teams trade draft capital for immediate starters makes deadline week feel like high-stakes strategy rather than random shuffling.',
    teamsInvolved: ['KC', 'BUF'],
    readTime: '3 min read',
    image: dramaSilhouetteImg,
    imageAlt: 'Backlit football player silhouette facing a sunlit stadium crowd before kickoff',
  },
  {
    id: 'sample-story-2',
    category: 'Rivalries',
    kicker: 'Sample Editorial · Rivalries',
    title: 'Inside the AFC North: Why Every Sunday Feels Personal',
    deck: 'Historic grudges, physical defenses, and cold-weather stakes where division records carry twice the weight.',
    takeaway:
      'Division rivals play twice every season, so coaches build rosters specifically to survive the team across the hall.',
    whyItMatters:
      'Even when records look lopsided on paper, familiarity turns divisional matchups into razor-thin fourth-quarter battles.',
    teamsInvolved: ['BAL', 'PIT', 'CIN', 'CLE'],
    readTime: '4 min read',
    image: helmetCloseupImg,
    imageAlt: 'Deep burgundy football helmet with matte bronze facemask under directional editorial lighting',
  },
  {
    id: 'story-contracts-cap',
    category: 'Contracts',
    kicker: 'Sample Editorial · Contracts',
    title: 'Guaranteed Money vs. Headline Numbers Explained',
    deck: 'Why a massive five-year contract headline rarely tells the whole story — and why agents care most about year-two guarantees.',
    takeaway:
      'NFL contracts are not always fully guaranteed; only the guaranteed portion is truly locked in regardless of future roster cuts.',
    whyItMatters:
      'Every summer contract standoff comes down to guaranteed cash and signing bonuses, not the flashy total number in breaking alerts.',
    teamsInvolved: ['DAL', 'SF'],
    readTime: '3 min read',
    image: gameDayTurfImg,
    imageAlt: 'Leather football resting on a crisp white yard line under evening stadium lights',
  },
  {
    id: 'story-qb-carousel',
    category: 'Player Moves',
    kicker: 'Sample Editorial · Player Moves',
    title: 'The Offseason Quarterback Domino Effect',
    deck: 'How one veteran signing sets off a chain reaction across free agency, draft boards, and coaching expectations.',
    takeaway:
      'Because quarterback play shapes every snap, one domino moving in March immediately changes how four or five front offices draft in April.',
    whyItMatters:
      'Follow the quarterback decisions first and every subsequent wide receiver signing and coaching hire clicks into focus.',
    teamsInvolved: ['MIN', 'LAR', 'NYG'],
    readTime: '3 min read',
    image: learnScarfFootballImg,
    imageAlt: 'Pebbled leather football resting on burgundy and cream striped knit cashmere',
  },
];

export type AnalogyRelationType = 'Play' | 'Rule' | 'Team';

export interface CuratedAnalogy {
  id: string;
  relationType: AnalogyRelationType;
  relatedTarget: string;
  relatedRoute: string;
  concept: string;
  headline: string;
  analogy: string;
  footballExplanation: string;
  watchFor: string;
}

export const CURATED_ANALOGIES: CuratedAnalogy[] = [
  {
    id: 'blitz',
    relationType: 'Play',
    relatedTarget: 'Defensive Blitz · Defense Lesson',
    relatedRoute: '/learn/defense',
    concept: 'The Blitz',
    headline: 'A Blitz is...',
    analogy: 'Like a group project where everyone suddenly shows up at your desk at once.',
    footballExplanation:
      'Normally, four defenders rush the quarterback while seven cover receivers. On a blitz, the defense sends extra linebackers or cornerbacks forward to force a rushed throw — leaving fewer defenders deep downfield.',
    watchFor: 'Look for linebackers creeping right up to the line of scrimmage just before the snap.',
  },
  {
    id: 'play-action',
    relationType: 'Play',
    relatedTarget: 'Play-Action Pass · Offense Lesson',
    relatedRoute: '/learn/offense',
    concept: 'Play-Action Pass',
    headline: 'Play-Action is...',
    analogy: 'Reaching for the check with full intention of letting someone else grab their wallet first.',
    footballExplanation:
      'The quarterback fakes a handoff to the running back so defenders step forward to stop the run, then pulls the ball back to throw over their heads to a wide-open receiver.',
    watchFor: 'Watch the linebackers take two steps toward the line — that pause creates the throwing window.',
  },
  {
    id: 'two-minute-drill',
    relationType: 'Team',
    relatedTarget: 'Kansas City Chiefs · Clock Strategy',
    relatedRoute: '/learn/game-strategy',
    concept: 'The Two-Minute Drill',
    headline: 'A Two-Minute Drill is...',
    analogy: 'Packing your carry-on in ten minutes because your rideshare is already turning onto your street.',
    footballExplanation:
      'Late in the second or fourth quarter, offenses like Kansas City skip the huddle, throw near the sidelines so receivers step out of bounds to stop the clock, and save timeouts for the final yardage.',
    watchFor: 'Notice receivers sprinting straight toward the white sideline after every catch.',
  },
  {
    id: 'tush-push-short-yardage',
    relationType: 'Team',
    relatedTarget: 'Philadelphia Eagles · 4th & 1 Power',
    relatedRoute: '/learn/downs-and-yardage',
    concept: '4th-and-Short Sneak',
    headline: 'A 4th-and-1 Quarterback Sneak is...',
    analogy: 'Everyone leaning forward together to nudge a stubborn subway door the final inch.',
    footballExplanation:
      'When an offense like Philadelphia needs just one yard on 4th down, the quarterback lines up directly behind the center and drives low behind the offensive line instead of risking a long handoff.',
    watchFor: 'Track the yellow first-down line — the ball only needs to cross that plane once.',
  },
  {
    id: 'pass-interference',
    relationType: 'Rule',
    relatedTarget: 'Pass Interference · Penalties Lesson',
    relatedRoute: '/learn/penalties',
    concept: 'Defensive Pass Interference',
    headline: 'Pass Interference is...',
    analogy: 'Grabbing someone’s shoulder before the bouquet is even tossed so they cannot reach up for it.',
    footballExplanation:
      'Once a forward pass is in the air, defenders have a right to play the ball — not tackle, hook, or block the receiver before the catch happens. In the NFL, the offense gets the ball right at the spot of the foul.',
    watchFor: 'Look to see whether the defender turned their head to find the ball or only watched the receiver.',
  },
  {
    id: 'red-zone',
    relationType: 'Rule',
    relatedTarget: 'The Red Zone · Football 101',
    relatedRoute: '/learn/football-101',
    concept: 'The Red Zone',
    headline: 'The Red Zone is...',
    analogy: 'Sitting in the final booth before the finish line where every parallel parking move suddenly counts double.',
    footballExplanation:
      'The final 20 yards before the opponent’s end zone. Because the field behind the defense shrinks, receivers have far less room to sprint deep — forcing tighter throws and creative play-calling.',
    watchFor: 'Check whether the offense settles for a 3-point field goal or converts the 6-point touchdown.',
  },
];

export type SlateWindow = 'All' | 'Sunday Early' | 'Sunday Late' | 'Primetime';

export interface DemoGameMatchup {
  id: string;
  window: Exclude<SlateWindow, 'All'>;
  weekLabel: string;
  dateLabel: string;
  timeLabel: string;
  awayTeamCode: string;
  homeTeamCode: string;
  venueLabel: string;
  storyline: string;
  whatToWatch: string;
  relatedLessonSlug: string;
  relatedLessonTitle: string;
  status: 'Sample Preview';
}

export const DEMO_GAME_SLATE: DemoGameMatchup[] = [
  {
    id: 'sample-game-1',
    window: 'Sunday Late',
    weekLabel: 'Sample Schedule Preview',
    dateLabel: 'Sunday Slate',
    timeLabel: '4:25 PM ET',
    awayTeamCode: 'BUF',
    homeTeamCode: 'KC',
    venueLabel: 'Sample Marquee Matchup · AFC Spotlight',
    storyline:
      'Two premier AFC quarterbacks trading possessions where third-down conversions and fourth-quarter clock management decide everything.',
    whatToWatch:
      'Watch how each defense mixes zone coverage with occasional late blitzes to keep big plays out of bounds.',
    relatedLessonSlug: 'game-strategy',
    relatedLessonTitle: 'Game Strategy',
    status: 'Sample Preview',
  },
  {
    id: 'sample-game-2',
    window: 'Primetime',
    weekLabel: 'Sample Schedule Preview',
    dateLabel: 'Sunday Night',
    timeLabel: '8:20 PM ET',
    awayTeamCode: 'SF',
    homeTeamCode: 'PHI',
    venueLabel: 'Sample Primetime Matchup · NFC Clash',
    storyline:
      'Physical offensive lines against disciplined front sevens — expect heavy motion, play-action fakes, and aggressive fourth-down calls.',
    whatToWatch:
      'Pay attention to pre-snap motion across the formation to spot whether the defense is playing man or zone.',
    relatedLessonSlug: 'offense',
    relatedLessonTitle: 'Offense',
    status: 'Sample Preview',
  },
  {
    id: 'sample-game-3',
    window: 'Sunday Early',
    weekLabel: 'Sample Schedule Preview',
    dateLabel: 'Sunday Early',
    timeLabel: '1:00 PM ET',
    awayTeamCode: 'BAL',
    homeTeamCode: 'PIT',
    venueLabel: 'Sample Division Matchup · AFC North',
    storyline:
      'A classic division rivalry built on defensive discipline, field position battles, and red-zone grit.',
    whatToWatch:
      'Track red-zone efficiency: kicking three-point field goals instead of scoring touchdowns often swings division games.',
    relatedLessonSlug: 'rules-and-scoring',
    relatedLessonTitle: 'Rules & Scoring',
    status: 'Sample Preview',
  },
  {
    id: 'sample-game-4',
    window: 'Sunday Late',
    weekLabel: 'Sample Schedule Preview',
    dateLabel: 'Sunday Late',
    timeLabel: '4:05 PM ET',
    awayTeamCode: 'DET',
    homeTeamCode: 'DAL',
    venueLabel: 'Sample Inter-Division Matchup · NFC',
    storyline:
      'Bold fourth-down aggression meets a high-tempo passing attack under bright late-afternoon lights.',
    whatToWatch:
      'Notice how often the offense stays on the field on 4th-and-short inside opponent territory.',
    relatedLessonSlug: 'downs-and-yardage',
    relatedLessonTitle: 'Downs & Yardage',
    status: 'Sample Preview',
  },
  {
    id: 'sample-game-5',
    window: 'Primetime',
    weekLabel: 'Sample Schedule Preview',
    dateLabel: 'Monday Night',
    timeLabel: '8:15 PM ET',
    awayTeamCode: 'CIN',
    homeTeamCode: 'MIN',
    venueLabel: 'Sample Monday Spotlight · Non-Conference',
    storyline:
      'Explosive wide receivers stretching the sidelines while cornerbacks battle without drawing pass-interference flags.',
    whatToWatch:
      'Keep an eye on yellow penalty flags during deep sideline passes and pre-snap crowd noise.',
    relatedLessonSlug: 'penalties',
    relatedLessonTitle: 'Penalties',
    status: 'Sample Preview',
  },
];
