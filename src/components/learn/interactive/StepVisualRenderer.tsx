import type { LessonVisualConfig } from '../../../types/nfl';
import { AnimatedPlayExplorer } from './AnimatedPlayExplorer';
import { DownsYardageSimulator } from './DownsYardageSimulator';
import { FootballFieldExplorer } from './FootballFieldExplorer';
import { ScoringExplorer } from './ScoringExplorer';
import {
  ClockStrategySimulator,
  CoverageToggleExplorer,
  FormationToggleExplorer,
  PenaltyDecisionExplorer,
  PenaltyFlagExplorer,
  QuarterTimelineExplorer,
  ScorebugDecoder,
  TackleVsSackExplorer,
  TurnoverSpotterExplorer,
} from './TacticalVisuals';
import { WhoIsOnTheField } from './WhoIsOnTheField';

interface StepVisualRendererProps {
  config: LessonVisualConfig;
}

export function StepVisualRenderer({ config }: StepVisualRendererProps) {
  switch (config.type) {
    case 'field-explorer':
      return <FootballFieldExplorer initialZone={config.initialZone} />;
    case 'who-is-on-field':
      return (
        <WhoIsOnTheField
          initialSide={config.initialSide}
          initialGroup={config.initialGroup}
        />
      );
    case 'downs-simulator':
      return <DownsYardageSimulator preset={config.preset} />;
    case 'scoring-explorer':
      return <ScoringExplorer initialMethod={config.initialMethod} />;
    case 'play-explorer':
      return <AnimatedPlayExplorer mode={config.mode} />;
    case 'quarter-timeline':
      return <QuarterTimelineExplorer />;
    case 'scorebug-decoder':
      return <ScorebugDecoder />;
    case 'formation-toggle':
      return <FormationToggleExplorer />;
    case 'coverage-toggle':
      return <CoverageToggleExplorer />;
    case 'tackle-vs-sack':
      return <TackleVsSackExplorer />;
    case 'turnover-spotter':
      return <TurnoverSpotterExplorer />;
    case 'penalty-decision':
      return <PenaltyDecisionExplorer />;
    case 'penalty-explorer':
      return <PenaltyFlagExplorer focus={config.focus} />;
    case 'clock-simulator':
      return <ClockStrategySimulator scenario={config.scenario} />;
  }
}
