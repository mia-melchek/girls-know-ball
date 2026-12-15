import type { ExplainerComparison, Lesson } from '../types/nfl';

export const LESSONS: Lesson[] = [
  {
    id: 'football-101',
    number: 1,
    slug: 'football-101',
    title: 'Football 101',
    shortDescription: 'The objective, 120-yard field, two 11-player units, and four-quarter clock.',
    readTimeMinutes: 3,
    concepts: ['The 120-Yard Field', '11 vs. 11', 'Run & Pass', 'Four Quarters'],
    steps: [
      {
        id: 'f101-s1',
        title: 'The 120-Yard Stage',
        summary:
          'Football is a territory battle across 100 playable yards framed by two 10-yard end zones. Click any part of the field below to see how it works.',
        learnMore:
          'Yard numbers climb from 10 to 50 at midfield, then count back down—so "their own 25" is far from scoring, while "the opponent’s 25" is right outside the red zone.',
        visual: { type: 'field-explorer', initialZone: 'endzone' },
      },
      {
        id: 'f101-s2',
        title: 'Two 11-Player Units',
        summary:
          'Only one team holds the ball at a time, so 11 offensive players try to advance while 11 defenders try to stop them. Tap any player or toggle Offense and Defense.',
        learnMore:
          'A third squad—Special Teams—enters briefly for kickoffs, punts, and field goals whenever possession or scoring kicks happen.',
        visual: { type: 'who-is-on-field', initialSide: 'all', initialGroup: 'qb' },
      },
      {
        id: 'f101-s3',
        title: 'How the Ball Moves',
        summary:
          'On every play, the offense chooses one of two engines: handing the ball off to run, or throwing it forward to pass. Press Play to watch both.',
        learnMore:
          'Passing gains bigger chunks quickly and stops the clock if dropped; running is steadier and keeps the clock rolling.',
        visual: { type: 'play-explorer', mode: 'run-pass' },
      },
      {
        id: 'f101-s4',
        title: 'Four Quarters of Time',
        summary:
          'An NFL game spans four 15-minute quarters separated by halftime. Tap any segment to see what changes.',
        learnMore:
          'Because the clock pauses on incomplete passes, out-of-bounds plays late, and timeouts, a 60-minute game takes around three hours to watch.',
        visual: { type: 'quarter-timeline' },
      },
    ],
    keyTakeaway:
      'Two 11-player squads battle across 100 yards of field over four 15-minute quarters—moving the ball by running or passing toward the opponent’s end zone.',
    quiz: [
      {
        id: 'f101-q1',
        question: 'Look at the highlighted area on the field—what do broadcasters call the final 20 yards before the end zone?',
        visualKind: 'field-redzone',
        options: ['Midfield', 'The Red Zone', 'The Neutral Zone', 'Own Territory'],
        correctIndex: 1,
        explanation: 'The final 20 yards before the opponent’s goal line is the Red Zone, where scoring chances jump.',
      },
      {
        id: 'f101-q2',
        question: 'How many playable yards lie between the two goal lines (excluding end zones)?',
        visualKind: 'field-100',
        options: ['80 yards', '100 yards', '110 yards', '120 yards'],
        correctIndex: 1,
        explanation: 'There are 100 yards between goal lines, plus two 10-yard end zones for 120 yards total.',
      },
      {
        id: 'f101-q3',
        question: 'How many players from each team are allowed on the field during a snap?',
        options: ['9 players', '11 players', '12 players', '15 players'],
        correctIndex: 1,
        explanation: 'Each side fields 11 players at once; having 12 on the field draws an automatic penalty.',
      },
      {
        id: 'f101-q4',
        question: 'How long is each quarter on the official NFL game clock?',
        options: ['10 minutes', '12 minutes', '15 minutes', '20 minutes'],
        correctIndex: 2,
        explanation: 'Regulation consists of four 15-minute quarters totaling 60 minutes of game clock.',
      },
    ],
  },
  {
    id: 'rules-scoring',
    number: 2,
    slug: 'rules-scoring',
    title: 'Rules & Scoring',
    shortDescription: 'Touchdowns, extra points, two-point tries, field goals, and rare safeties.',
    readTimeMinutes: 3,
    concepts: ['Touchdown (6)', 'PAT (+1) vs. 2-Pt (+2)', 'Field Goal (3)', 'Safety (2)'],
    steps: [
      {
        id: 'rs-s1',
        title: 'Touchdowns & Point-After Tries',
        summary:
          'Cross the goal line with possession for 6 points, then pick a 1-point kick or a 2-point play. Click Touchdown, Extra Point, or 2-Point Try to watch the score move.',
        learnMore:
          'Even the tip of the ball crossing the front edge of the white goal line counts—that is why players stretch the ball toward the orange pylon.',
        visual: { type: 'scoring-explorer', initialMethod: 'td' },
      },
      {
        id: 'rs-s2',
        title: 'Taking the Three: Field Goals',
        summary:
          'When a drive stalls within roughly 35–40 yards of the end zone, the kicker boots the ball through the yellow uprights for 3 points.',
        learnMore:
          'Missing a field goal gives zero points and hands the ball to the opponent at the spot of the kick (or the 20-yard line).',
        visual: { type: 'scoring-explorer', initialMethod: 'fg' },
      },
      {
        id: 'rs-s3',
        title: 'The Rare 2-Point Safety',
        summary:
          'Trap the offensive ball carrier inside their own end zone and the defense scores 2 points—plus gets the ball right back.',
        learnMore:
          'Intentional grounding inside one’s own end zone or stepping out the back of your own end zone also awards a safety.',
        visual: { type: 'scoring-explorer', initialMethod: 'safety' },
      },
    ],
    keyTakeaway:
      'Touchdowns bring 6 points (plus a 1- or 2-point bonus try), field goals add 3 points, and tackling an offense inside their own end zone scores a 2-point safety.',
    quiz: [
      {
        id: 'rs-q1',
        question: 'A team trails 21–13, scores a touchdown (21–19), and lines up at the 2-yard line. What are they attempting?',
        visualKind: 'scoring-2pt',
        options: ['A 1-point kick', 'A 2-point conversion to tie the game', 'A 3-point field goal', 'A safety'],
        correctIndex: 1,
        explanation: 'Running or passing into the end zone from the 2-yard line earns 2 bonus points to tie the game at 21.',
      },
      {
        id: 'rs-q2',
        question: 'Which scoring play shown here awards 2 points to the defense AND gives them possession?',
        visualKind: 'scoring-safety',
        options: ['Field Goal', 'Touchback', 'Safety', 'Extra Point'],
        correctIndex: 2,
        explanation: 'Tackling the offense in their own end zone scores a 2-point safety for the defense and forces a free kick.',
      },
      {
        id: 'rs-q3',
        question: 'How many points is a touchdown worth before the bonus point-after attempt?',
        options: ['3 points', '6 points', '7 points', '8 points'],
        correctIndex: 1,
        explanation: 'A touchdown itself is worth 6 points; the kick (+1) or two-point play (+2) follows immediately.',
      },
      {
        id: 'rs-q4',
        question: 'When an offense stalls near the opponent’s 25-yard line on 4th down, what scores 3 points?',
        options: ['Punting deep', 'Kicking a field goal through the uprights', 'Taking a knee', 'A two-point conversion'],
        correctIndex: 1,
        explanation: 'Kicking the ball over the crossbar and between the uprights on a regular drive earns 3 points.',
      },
    ],
  },
  {
    id: 'downs-yardage',
    number: 3,
    slug: 'downs-yardage',
    title: 'Downs & Yardage',
    shortDescription: 'Simulate gaining yards, read "3rd & 7" scorebugs, and make fourth-down calls.',
    readTimeMinutes: 3,
    concepts: ['4 Downs for 10 Yards', 'Scorebug Shorthand', '4th-Down Crossroads'],
    steps: [
      {
        id: 'dy-s1',
        title: 'The 10-Yard Contract',
        summary:
          'The offense gets four tries (downs) to move 10 yards forward. Click the play buttons below to see how crossing the dashed marker resets the count to 1st & 10.',
        learnMore:
          'On TV, broadcasters paint a blue line where the play begins (line of scrimmage) and a yellow line 10 yards ahead (line to gain).',
        visual: { type: 'downs-simulator', preset: 'fresh' },
      },
      {
        id: 'dy-s2',
        title: 'Reading the TV Scorebug',
        summary:
          'The first number is which try you are on; the second number is how many yards remain. Click each example to decode it on the field.',
        learnMore:
          'Once the offense gets within 10 yards of the end zone, the second number turns into "Goal"—meaning only a touchdown scores.',
        visual: { type: 'scorebug-decoder' },
      },
      {
        id: 'dy-s3',
        title: 'The Fourth-Down Crossroads',
        summary:
          'Fail on 4th down and the opponent takes over right where you stopped. Test whether to Punt, Kick a Field Goal, or Go For It from the 34-yard line.',
        learnMore:
          'Modern coaches go for it on 4th & 1 or 4th & 2 near midfield far more often than in decades past because analytics favor keeping possession.',
        visual: { type: 'downs-simulator', preset: 'fourth-down' },
      },
    ],
    keyTakeaway:
      'Every drive is a four-play quest to gain 10 yards—cross the yellow line to earn four fresh downs, or choose on 4th down between a punt, a field goal, or going for it.',
    quiz: [
      {
        id: 'dy-q1',
        question: 'Look at this scorebug: how many yards does the offense still need for a new 1st down?',
        visualKind: 'downs-3rd-4',
        options: ['3 yards', '4 yards', '7 yards', '10 yards'],
        correctIndex: 1,
        explanation: 'In "3rd & 4," it is 3rd down with 4 yards remaining to reach the first-down marker.',
      },
      {
        id: 'dy-q2',
        question: 'Why does this scorebug say "1st & Goal" instead of "1st & 10"?',
        visualKind: 'downs-goal',
        options: [
          'It is the final minute of the game',
          'The ball is inside the opponent’s 10-yard line, so only the end zone remains',
          'The team already used all three timeouts',
          'A field goal was just blocked',
        ],
        correctIndex: 1,
        explanation: 'Inside the 10-yard line there aren’t 10 yards left before the goal line, so it becomes 1st & Goal.',
      },
      {
        id: 'dy-q3',
        question: 'On 1st & 10, a running back gains 6 yards. What is the next down and distance?',
        options: ['1st & 4', '2nd & 4', '2nd & 6', '3rd & 4'],
        correctIndex: 1,
        explanation: 'One try is used (moving to 2nd down) and 6 of the 10 yards are gained (leaving 4): 2nd & 4.',
      },
      {
        id: 'dy-q4',
        question: 'What happens if an offense goes for it on 4th down and comes up 1 yard short?',
        options: [
          'They get a 5th down',
          'Turnover on downs—the opponent takes over at that exact spot',
          'A 10-yard penalty is assessed',
          'The defense scores 2 points',
        ],
        correctIndex: 1,
        explanation: 'Failing on 4th down hands possession immediately to the opposing team where the play ended.',
      },
    ],
  },
  {
    id: 'positions',
    number: 4,
    slug: 'positions',
    title: 'Positions',
    shortDescription: 'Explore all 11 offensive and 11 defensive roles interactively on the field.',
    readTimeMinutes: 4,
    concepts: ['QB & Backfield', 'O-Line & Receivers', 'Front Seven', 'Secondary'],
    steps: [
      {
        id: 'pos-s1',
        title: 'The Quarterback & Running Back',
        summary:
          'Every play flows through the Quarterback, with the Running Back right behind them ready for handoffs or protection. Tap QB or RB to inspect their roles.',
        learnMore:
          'The Center snaps the ball between their legs directly to the QB to start every offensive play.',
        visual: { type: 'who-is-on-field', initialSide: 'offense', initialGroup: 'qb' },
      },
      {
        id: 'pos-s2',
        title: 'Protectors & Pass Catchers',
        summary:
          'Five Offensive Linemen shield the pocket while Wide Receivers and Tight Ends stretch the defense. Tap OL, WR, or TE below.',
        learnMore:
          'The Left Tackle protects a right-handed QB’s blind side—making it one of the most valuable roles in football.',
        visual: { type: 'who-is-on-field', initialSide: 'offense', initialGroup: 'ol' },
      },
      {
        id: 'pos-s3',
        title: 'The Defensive Front Seven',
        summary:
          'Up front, Defensive Linemen battle the trenches while Linebackers roam behind them to stuff runs and cover the middle. Click DL or LB.',
        learnMore:
          'The middle linebacker often wears a green radio helmet sticker to relay play calls from the defensive coordinator.',
        visual: { type: 'who-is-on-field', initialSide: 'defense', initialGroup: 'lb' },
      },
      {
        id: 'pos-s4',
        title: 'The Deep Secondary',
        summary:
          'Cornerbacks mirror receivers along the sidelines while Safeties patrol deep overhead to erase explosive throws. Tap CB or S.',
        learnMore:
          'Safeties act as the last line of defense—if a receiver slips past a cornerback, a safety tries to make the tackle or interception.',
        visual: { type: 'who-is-on-field', initialSide: 'defense', initialGroup: 'cb' },
      },
    ],
    keyTakeaway:
      'Offense layers five protectors in front of the QB, RB, TE, and WRs; defense answers with trench rushers, roaming linebackers, and a deep secondary of cornerbacks and safeties.',
    quiz: [
      {
        id: 'pos-q1',
        question: 'Look at the circled player standing behind the five linemen—who directs the huddle and throws the pass?',
        visualKind: 'position-qb-pocket',
        options: ['Center', 'Quarterback (QB)', 'Tight End', 'Safety'],
        correctIndex: 1,
        explanation: 'The Quarterback takes the snap from the Center, reads the defense, and hands off or throws.',
      },
      {
        id: 'pos-q2',
        question: 'Which defensive player lines up wide across from a Wide Receiver to guard them down the sideline?',
        visualKind: 'position-cb',
        options: ['Defensive Tackle', 'Cornerback (CB)', 'Left Guard', 'Punter'],
        correctIndex: 1,
        explanation: 'Cornerbacks align across from wide receivers to disrupt routes and contest passes.',
      },
      {
        id: 'pos-q3',
        question: 'Why is the Tight End called a hybrid position?',
        options: [
          'They play both offense and defense',
          'They block like a lineman and catch passes like a receiver',
          'They kick field goals and snap the ball',
          'They stand behind the punter',
        ],
        correctIndex: 1,
        explanation: 'Tight Ends line up beside the offensive line to block on runs and release into routes on passes.',
      },
      {
        id: 'pos-q4',
        question: 'Which unit protects the quarterback and opens running lanes, yet cannot catch forward passes?',
        options: ['Wide Receivers', 'The five Offensive Linemen', 'Linebackers', 'Running Backs'],
        correctIndex: 1,
        explanation: 'The Center, two Guards, and two Tackles are ineligible to catch forward passes by rule.',
      },
    ],
  },
  {
    id: 'offense',
    number: 5,
    slug: 'offense',
    title: 'Offense',
    shortDescription: 'Animated run vs. pass plays, formations, play-action fakes, and screens.',
    readTimeMinutes: 4,
    concepts: ['Run vs. Pass', 'Formations', 'Play-Action', 'Screen Pass'],
    steps: [
      {
        id: 'off-s1',
        title: 'Run Game vs. Air Attack',
        summary:
          'Compare a designed inside run against a slant pass. Press Play and switch modes to see how routes open up space.',
        learnMore:
          'Smart offenses mix run and pass on early downs so linebackers can’t cheat toward either one.',
        visual: { type: 'play-explorer', mode: 'run-pass' },
      },
      {
        id: 'off-s2',
        title: 'Under Center vs. Shotgun',
        summary:
          'Watch how quarterback depth and receiver spacing change across the NFL’s most common formations.',
        learnMore:
          '"11 personnel" simply counts 1 Running Back + 1 Tight End—leaving 3 Wide Receivers on the field.',
        visual: { type: 'formation-toggle' },
      },
      {
        id: 'off-s3',
        title: 'The Art of Play-Action',
        summary:
          'Press Play to watch how faking a handoff freezes the linebacker and opens a clean throwing window behind them.',
        learnMore:
          'Even after a few modest 3-yard runs, play-action works because linebackers are trained to react instantly to run cues.',
        visual: { type: 'play-explorer', mode: 'play-action' },
      },
      {
        id: 'off-s4',
        title: 'The Screen Pass Trap',
        summary:
          'When defenders rush too aggressively, offenses invite them upfield and slip a short pass right behind them. Press Play to watch.',
        learnMore:
          'Once the running back catches the screen, offensive linemen release out in front to form a moving convoy of blockers.',
        visual: { type: 'play-explorer', mode: 'screen' },
      },
    ],
    keyTakeaway:
      'Offenses create conflict by pairing formations with deception—using runs to pull defenders forward and play-action or screens to punish overreaction.',
    quiz: [
      {
        id: 'off-q1',
        question: 'Look at where the QB stands 5 yards behind the Center—what formation is this?',
        visualKind: 'offense-shotgun',
        options: ['Under Center', 'Shotgun', 'Victory Formation', 'Goal-Line Jumbo'],
        correctIndex: 1,
        explanation: 'Standing ~5 yards behind the center is Shotgun, giving the quarterback time and vision to pass.',
      },
      {
        id: 'off-q2',
        question: 'In this diagram, the QB fakes a handoff to pull the LB forward before throwing behind him. What is this called?',
        visualKind: 'offense-playaction',
        options: ['A screen pass', 'A play-action pass', 'A kneel-down', 'A spike'],
        correctIndex: 1,
        explanation: 'Play-action fakes a run to draw defenders forward, opening passing lanes behind them.',
      },
      {
        id: 'off-q3',
        question: 'What does "11 personnel" tell you is on the field?',
        options: [
          '1 Running Back, 1 Tight End, and 3 Wide Receivers',
          '11 receivers split near the sidelines',
          '1 Quarterback and 4 Tight Ends',
          '11 defenders in the box',
        ],
        correctIndex: 0,
        explanation: 'Personnel digits count RBs then TEs: 1 RB + 1 TE leaves 3 WRs among the five skill players.',
      },
      {
        id: 'off-q4',
        question: 'How does a screen pass turn an aggressive defense against itself?',
        options: [
          'It throws 50 yards deep immediately',
          'It lets rushers fly past and flips a short pass behind them to blockers',
          'It calls for a punt on 2nd down',
          'It draws an automatic false start',
        ],
        correctIndex: 1,
        explanation: 'A screen lets pass rushers commit upfield, then drops the ball safely behind them.',
      },
    ],
  },
  {
    id: 'defense',
    number: 6,
    slug: 'defense',
    title: 'Defense',
    shortDescription: 'Man vs. zone coverage, sacks vs. tackles, takeaways, and the blitz.',
    readTimeMinutes: 4,
    concepts: ['Man vs. Zone', 'Sack vs. Tackle', 'Takeaways', 'The Blitz'],
    steps: [
      {
        id: 'def-s1',
        title: 'Man vs. Zone Coverage',
        summary:
          'Toggle between Man and Zone to see whether defenders shadow one specific receiver or guard shaded patches of turf.',
        learnMore:
          'Many defenses disguise their shell before the snap—standing like man coverage, then bailing into deep zones right as the ball moves.',
        visual: { type: 'coverage-toggle' },
      },
      {
        id: 'def-s2',
        title: 'Tackle vs. Sack',
        summary:
          'Where the quarterback is brought down changes everything. Switch between behind the line and past the line to compare.',
        learnMore:
          'A sack doesn’t just cost yards—it keeps the offense moving backward toward a long 3rd down.',
        visual: { type: 'tackle-vs-sack' },
      },
      {
        id: 'def-s3',
        title: 'Interceptions & Fumbles',
        summary:
          'Defense can flip possession instantly with a takeaway. Compare stealing a pass mid-air versus recovering a dropped ball.',
        learnMore:
          'If a pass hits the grass before a defender secures it, it is just an incomplete pass—no turnover.',
        visual: { type: 'turnover-spotter' },
      },
      {
        id: 'def-s4',
        title: 'Sending the Blitz',
        summary:
          'Press Play to watch extra linebackers charge the quarterback—high pressure up front, single coverage behind.',
        learnMore:
          'Normally four linemen rush while seven drop back; blitzing sends five or more rushers to force a rushed decision.',
        visual: { type: 'play-explorer', mode: 'blitz' },
      },
    ],
    keyTakeaway:
      'Defenses mix man and zone shells to disguise space, hunt sacks behind the line, and send calculated blitzes to force turnovers.',
    quiz: [
      {
        id: 'def-q1',
        question: 'The QB is brought down behind the line of scrimmage before throwing. What is this play?',
        visualKind: 'defense-sack',
        options: ['A regular tackle', 'A sack', 'An incomplete pass', 'Offside'],
        correctIndex: 1,
        explanation: 'Downing the passer behind the line of scrimmage is a sack, costing the offense a down and lost yards.',
      },
      {
        id: 'def-q2',
        question: 'Look at the extra linebacker sprinting straight into the pocket—what is the defense doing?',
        visualKind: 'defense-blitz',
        options: ['Playing prevent defense', 'Sending a blitz', 'Running Victory Formation', 'Punting'],
        correctIndex: 1,
        explanation: 'Sending extra defenders beyond the four defensive linemen to rush the QB is called a blitz.',
      },
      {
        id: 'def-q3',
        question: 'In Zone Coverage, what are defensive backs primarily guarding?',
        options: [
          'One assigned receiver everywhere on the field',
          'Specific areas of the field while reading the quarterback’s eyes',
          'Only the offensive linemen',
          'The sideline boundary',
        ],
        correctIndex: 1,
        explanation: 'Zone defenders guard assigned patches of turf and swarm toward the ball once thrown.',
      },
      {
        id: 'def-q4',
        question: 'What separates a fumble from an interception?',
        options: [
          'A fumble happens when a player drops a ball they already possessed; an interception is a pass caught mid-air',
          'An interception only happens on 4th down',
          'A fumble is worth 3 points automatically',
          'They are two names for the exact same play',
        ],
        correctIndex: 0,
        explanation: 'Interceptions steal forward passes out of the air; fumbles occur when a ball carrier drops a live ball.',
      },
    ],
  },
  {
    id: 'penalties',
    number: 7,
    slug: 'penalties',
    title: 'Penalties',
    shortDescription: 'Accept vs. decline choices, 5/10/15-yard fouls, and pass interference.',
    readTimeMinutes: 4,
    concepts: ['Accept or Decline', '5-Yd Pre-Snap', 'Holding & Personal', 'Spot Fouls'],
    steps: [
      {
        id: 'pen-s1',
        title: 'Yellow Flag: Accept or Decline?',
        summary:
          'When a flag flies, the non-offending coach picks the better outcome. Test this real sideline choice below.',
        learnMore:
          'You will often hear the referee say "The penalty is declined"—meaning the offense gained way more on the play than the flag offered.',
        visual: { type: 'penalty-decision' },
      },
      {
        id: 'pen-s2',
        title: '5-Yard Pre-Snap & Timing Slips',
        summary:
          'Tap each 5-yard penalty to see the difference between an offensive False Start, defensive Offside, and Delay of Game.',
        learnMore:
          'Because Offside doesn’t stop the snap, savvy quarterbacks treat it as a "free play" to launch a deep throw.',
        visual: { type: 'penalty-explorer', focus: 'presnap' },
      },
      {
        id: 'pen-s3',
        title: '10- & 15-Yard Holding and Safety Fouls',
        summary:
          'Grabbing blockers costs 10 yards, while roughing the quarterback jumps to 15 yards and an automatic 1st down.',
        learnMore:
          'Defensive Holding is only 5 yards—but it still grants an automatic 1st down, keeping drives alive on 3rd down.',
        visual: { type: 'penalty-explorer', focus: 'holding-personal' },
      },
      {
        id: 'pen-s4',
        title: 'The Spot Foul: Pass Interference',
        summary:
          'Shove a receiver early on a deep throw and the ball jumps all the way to the spot of the foul. Explore both sides below.',
        learnMore:
          'Incidental hand-fighting while both players are looking back to catch the ball is usually allowed.',
        visual: { type: 'penalty-explorer', focus: 'dpi' },
      },
    ],
    keyTakeaway:
      'Group penalties by scale: 5 yards for pre-snap slips, 10 yards for offensive holding, 15 yards for personal fouls, and spot-of-the-foul for defensive pass interference.',
    quiz: [
      {
        id: 'pen-q1',
        question: 'Look at the defender jumping across the line right at the snap—what is this 5-yard foul?',
        visualKind: 'penalty-offside',
        options: ['False Start', 'Offside', 'Offensive Holding', 'Pass Interference'],
        correctIndex: 1,
        explanation: 'A defender crossing the line of scrimmage at the snap is Offside (5 yards against the defense).',
      },
      {
        id: 'pen-q2',
        question: 'A cornerback tackles a receiver 35 yards downfield before the ball arrives. Where is the ball placed?',
        visualKind: 'penalty-dpi',
        options: [
          'Only 5 yards ahead',
          'At the exact spot of the foul (+35 yards and an automatic 1st down)',
          '15 yards back from the line',
          'At midfield',
        ],
        correctIndex: 1,
        explanation: 'NFL Defensive Pass Interference is a spot foul, placing the ball wherever the interference occurred.',
      },
      {
        id: 'pen-q3',
        question: 'Why would a coach decline a 5-yard defensive penalty?',
        options: [
          'Because their offense already gained 25 yards on the actual play',
          'Because coaches only get three accepted flags per half',
          'To trade yards for an extra timeout',
          'Because 5-yard fouls can’t be accepted in the 4th quarter',
        ],
        correctIndex: 0,
        explanation: 'Teams always keep whichever result is better—a 25-yard completion beats a 5-yard penalty.',
      },
      {
        id: 'pen-q4',
        question: 'How many yards does a standard Offensive Holding call move the offense backward?',
        options: ['5 yards', '10 yards', '15 yards', 'Spot of the foul'],
        correctIndex: 1,
        explanation: 'Offensive Holding is a 10-yard penalty.',
      },
    ],
  },
  {
    id: 'game-strategy',
    number: 8,
    slug: 'game-strategy',
    title: 'Game Strategy',
    shortDescription: 'Simulate clock management, timeouts, the two-minute drill, and Victory Formation.',
    readTimeMinutes: 4,
    concepts: ['Stopping the Clock', 'Three Timeouts', 'Two-Minute Drill', 'Victory Formation'],
    steps: [
      {
        id: 'gs-s1',
        title: 'When the Clock Stops vs. Runs',
        summary:
          'Time is currency late in the 4th quarter. Click each play outcome below to see how it drains or freezes the 1:42 clock.',
        learnMore:
          'Stepping out of bounds stops the clock all the way until the next snap during the final 2 minutes of the 1st half and final 5 minutes of the 2nd half.',
        visual: { type: 'clock-simulator', scenario: 'two-minute' },
      },
      {
        id: 'gs-s2',
        title: 'Two-Minute Hurry-Up Drill',
        summary:
          'Watch how a trailing offense skips the huddle and targets the sidelines to gain yards without losing seconds.',
        learnMore:
          'If caught in bounds with no timeouts, the QB can rush the offense to the line and spike the ball into the turf—sacrificing one down to freeze the clock.',
        visual: { type: 'play-explorer', mode: 'two-minute' },
      },
      {
        id: 'gs-s3',
        title: 'Victory Formation',
        summary:
          'Leading late when the opponent is out of timeouts? Click Take a Knee to see how a team safely runs out the final minute.',
        learnMore:
          'Each kneel uses roughly 40 seconds of play clock—meaning three knees can erase nearly two full minutes with zero risk of a fumble.',
        visual: { type: 'clock-simulator', scenario: 'victory' },
      },
    ],
    keyTakeaway:
      'Trailing teams preserve seconds with incomplete passes, sidelines, timeouts, and spikes; leading teams drain them safely with in-bounds runs and Victory Formation kneels.',
    quiz: [
      {
        id: 'gs-q1',
        question: 'With 0:18 left and zero timeouts, the QB snaps and throws the ball straight into the turf. Why?',
        visualKind: 'clock-spike',
        options: [
          'It was an accidental fumble',
          'A legal spike stops the clock immediately at the cost of one down',
          'To draw a 15-yard penalty',
          'To reset the quarter to 15:00',
        ],
        correctIndex: 1,
        explanation: 'Spiking the ball counts as an incomplete pass—costing one down to freeze the clock for the next play or kick.',
      },
      {
        id: 'gs-q2',
        question: 'Look at this late-game alignment where the QB simply kneels after the snap. Why do teams use it?',
        visualKind: 'clock-victory',
        options: [
          'To attempt a surprise deep pass',
          'To safely run 40 seconds off the clock per play when leading with no fumble risk',
          'To stop the clock for a field goal',
          'Because they ran out of offensive linemen',
        ],
        correctIndex: 1,
        explanation: 'Victory Formation protects the ball while draining the remaining clock when the opponent has no timeouts.',
      },
      {
        id: 'gs-q3',
        question: 'How many timeouts does each NFL team receive per half?',
        options: ['2 (carrying over)', '3 per half (they do not carry over)', '4 per game', 'Unlimited'],
        correctIndex: 1,
        explanation: 'Teams get three timeouts in the first half and a fresh three timeouts in the second half.',
      },
      {
        id: 'gs-q4',
        question: 'Which play keeps the game clock ticking continuously in the final two minutes?',
        options: [
          'An incomplete pass',
          'A running back tackled in the middle of the field with no timeout',
          'A receiver stepping out of bounds',
          'The Two-Minute Warning',
        ],
        correctIndex: 1,
        explanation: 'Tackles made inside the boundaries keep the clock running unless a timeout is called.',
      },
    ],
  },
];

export const EXPLAINER_COMPARISONS: ExplainerComparison[] = [
  {
    id: 'false-start-vs-offside',
    title: 'False Start vs. Offside',
    leftTerm: 'False Start (Offense)',
    leftSummary:
      'An offensive player moves abruptly after getting set before the ball is snapped. Officials blow the whistle dead immediately and march the offense back 5 yards.',
    rightTerm: 'Offside (Defense)',
    rightSummary:
      'A defensive player lines up across the line of scrimmage or jumps past it when the ball is snapped. Play usually continues, giving the offense a "free play" plus 5 yards if they want it.',
    spotTheDifference: 'Offense flinches early = False Start (play stops). Defense crosses the line = Offside (5 yards).',
  },
  {
    id: 'incomplete-vs-interception',
    title: 'Incomplete Pass vs. Interception',
    leftTerm: 'Incomplete Pass',
    leftSummary:
      'A forward pass hits the turf before anyone catches it, or is caught out of bounds. The ball stays with the offense, the clock stops, and the play moves to the next down.',
    rightTerm: 'Interception',
    rightSummary:
      'A defensive player catches the quarterback’s forward pass cleanly out of the air before it touches the ground and gets in bounds. Possession flips immediately to the defense.',
    spotTheDifference: 'Hits the grass = Incomplete (offense keeps it). Caught in the air by defense = Interception (turnover).',
  },
  {
    id: 'sack-vs-tackle',
    title: 'Sack vs. Tackle',
    leftTerm: 'Sack',
    leftSummary:
      'A defender brings down the quarterback behind the line of scrimmage while they are still looking to throw a pass. It costs the offense both a down and lost yardage.',
    rightTerm: 'Tackle',
    rightSummary:
      'Any stop that brings a ball carrier to the ground once they have passed the line of scrimmage or are running a designed rush play.',
    spotTheDifference: 'All sacks are tackles, but only tackling the passer behind the starting line counts as a sack.',
  },
  {
    id: 'punt-vs-going-for-it',
    title: 'Punt vs. Going For It on Fourth Down',
    leftTerm: 'Punt',
    leftSummary:
      'The conservative, field-position choice: the punter kicks the ball deep downfield to force the opponent to start their drive far away from scoring range.',
    rightTerm: 'Going For It',
    rightSummary:
      'The aggressive choice: keeping the offense on the field on 4th down to try to reach the first-down line or end zone. Succeed and the drive continues; fail and the opponent gets the ball right there.',
    spotTheDifference: 'Punt trades possession for better field position; going for it risks great field position to keep the ball.',
  },
  {
    id: 'touchdown-vs-field-goal',
    title: 'Touchdown vs. Field Goal',
    leftTerm: 'Touchdown (6 Points)',
    leftSummary:
      'Crossing the goal line with the ball or catching a pass inside the end zone. Worth 6 points, plus a bonus 1-point kick or 2-point conversion try.',
    rightTerm: 'Field Goal (3 Points)',
    rightSummary:
      'Kicking the ball off a holder’s fingertips, over the crossbar, and between the yellow uprights — usually chosen on 4th down when inside the opponent’s 35–40 yard line.',
    spotTheDifference: 'Cross the goal line = 6 points (+ bonus try). Kick through the uprights on a regular drive = 3 points.',
  },
  {
    id: 'fumble-vs-interception',
    title: 'Fumble vs. Interception',
    leftTerm: 'Fumble',
    leftSummary:
      'A player who already has full possession (runner, receiver, or quarterback) drops or loses control of the ball before being tackled down. It is a live ball either team can recover.',
    rightTerm: 'Interception',
    rightSummary:
      'A pass is stolen straight out of the air before it ever reaches the intended offensive receiver — possession belongs exclusively to the defense the moment they catch it.',
    spotTheDifference: 'Ball dropped after possession = Fumble (anyone can grab it). Pass caught mid-air by defense = Interception.',
  },
];
