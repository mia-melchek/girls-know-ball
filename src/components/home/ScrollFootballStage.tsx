import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { type RefObject, useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { EditorialFootball } from './EditorialFootball';

interface Point {
  x: number;
  y: number;
}

interface ScrollStageProps {
  journeyRef: RefObject<HTMLDivElement | null>;
  heroBallRef: RefObject<HTMLDivElement | null>;
  scrollCueRef: RefObject<HTMLDivElement | null>;
  sectionARef: RefObject<HTMLElement | null>;
  sectionBRef: RefObject<HTMLElement | null>;
  sectionCRef: RefObject<HTMLElement | null>;
  bottomCueRef: RefObject<HTMLDivElement | null>;
}

interface TravelSample {
  scroll: number;
  x: number;
  y: number;
  scale: number;
  rotate: number;
}

interface MeasuredStage {
  width: number;
  height: number;
  heroBallWidth: number;
  ribbonD: string;
  dots: Point[];
  samples: TravelSample[];
  heroCenter: Point;
}

/**
 * Converts a sequence of anchor points into a C1-smooth Catmull-Rom cubic Bezier SVG path
 * with zero sharp corners or abrupt kinks.
 */
function catmullRomToSvgPath(pts: Point[], tension = 0.48): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = p1.x + ((p2.x - p0.x) * tension) / 3;
    const cp1y = p1.y + ((p2.y - p0.y) * tension) / 3;
    const cp2x = p2.x - ((p3.x - p1.x) * tension) / 3;
    const cp2y = p2.y - ((p3.y - p1.y) * tension) / 3;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  return d;
}

export function ScrollFootballStage({
  journeyRef,
  heroBallRef,
  scrollCueRef,
  sectionARef,
  sectionBRef,
  sectionCRef,
  bottomCueRef,
}: ScrollStageProps) {
  const shouldReduceMotion = useReducedMotion();
  const hiddenPathRef = useRef<SVGPathElement>(null);
  const [stage, setStage] = useState<MeasuredStage | null>(null);

  const measureAndBuild = useCallback(() => {
    const container = journeyRef.current;
    const heroEl = heroBallRef.current;
    const cueEl = scrollCueRef.current;
    const secA = sectionARef.current;
    const secB = sectionBRef.current;
    const secC = sectionCRef.current;
    const botEl = bottomCueRef.current;

    if (!container || !heroEl || !cueEl || !secA || !secB || !secC || !botEl) {
      return;
    }

    const cRect = container.getBoundingClientRect();
    const isDesktop = window.innerWidth >= 768;
    const vh = Math.max(window.innerHeight, 560);
    const scrollTop = window.scrollY;
    const docTop = cRect.top + scrollTop;
    const docHeight = document.documentElement.scrollHeight;
    const maxScroll = Math.max(240, docHeight - vh);

    const relCenter = (el: Element): Point => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - cRect.left + r.width / 2,
        y: r.top - cRect.top + r.height / 2,
      };
    };

    const hRect = heroEl.getBoundingClientRect();
    const heroBallWidth = Math.max(235, Math.min(410, hRect.width || 375));
    const baseHeight = heroBallWidth * (520 / 820);
    const heroCenter = relCenter(heroEl);

    const cueRect = cueEl.getBoundingClientRect();
    const aRect = secA.getBoundingClientRect();
    const bRect = secB.getBoundingClientRect();
    const cSecRect = secC.getBoundingClientRect();
    const botRect = botEl.getBoundingClientRect();

    const w = cRect.width;
    const cueStart: Point = {
      x: cueRect.left - cRect.left + cueRect.width / 2,
      y: cueRect.bottom - cRect.top + 6,
    };

    const aTop = aRect.top - cRect.top;
    const aBot = aRect.bottom - cRect.top;
    const bTop = bRect.top - cRect.top;
    const bBot = bRect.bottom - cRect.top;
    const cTop = cSecRect.top - cRect.top;
    const botTarget: Point = {
      x: botRect.left - cRect.left + botRect.width / 2,
      y: botRect.top - cRect.top - 10,
    };

    // Smooth S-curve control anchors flowing from the cue down between sections
    const ribbonAnchors: Point[] = isDesktop
      ? [
          cueStart,
          { x: w * 0.65, y: aTop + (aBot - aTop) * 0.34 },
          { x: w * 0.585, y: aTop + (aBot - aTop) * 0.72 },
          { x: w * 0.405, y: bTop + (bBot - bTop) * 0.14 },
          { x: w * 0.515, y: bTop + (bBot - bTop) * 0.48 },
          { x: w * 0.415, y: cTop + (botTarget.y - cTop) * 0.18 },
          { x: w * 0.535, y: cTop + (botTarget.y - cTop) * 0.62 },
          botTarget,
        ]
      : [
          cueStart,
          { x: w * 0.84, y: aTop + (aBot - aTop) * 0.25 },
          { x: w * 0.86, y: aBot + 8 },
          { x: w * 0.16, y: bTop + (bBot - bTop) * 0.42 },
          { x: w * 0.84, y: cTop + 12 },
          botTarget,
        ];

    const ribbonD = catmullRomToSvgPath(ribbonAnchors, 0.55);

    // Sample exact coordinates along the visible curve via getPointAtLength
    const pathEl = hiddenPathRef.current;
    const totalSamples = 36;
    const samples: TravelSample[] = [];

    if (pathEl) {
      pathEl.setAttribute('d', ribbonD);
      const totalLen = pathEl.getTotalLength();

      // Step 0: Resting cleanly inside the pink shape on the right of hero
      const heroRotate = isDesktop ? -7 : -5;
      samples.push({
        scroll: 0,
        x: heroCenter.x - heroBallWidth / 2,
        y: heroCenter.y - baseHeight / 2,
        scale: 1,
        rotate: heroRotate,
      });

      // Enter the visible curved ribbon gracefully past Scroll to Explore into Section A's open arc
      const sPathJoin = Math.min(maxScroll * 0.22, Math.max(100, docTop + ribbonAnchors[1].y - vh * 0.52));
      const sEnd = Math.max(sPathJoin + 240, Math.min(maxScroll, docTop + botTarget.y - vh * 0.62));
      const joinT = 0.08;
      const joinPt = pathEl.getPointAtLength(totalLen * joinT);

      // Gentle curved bridge midpoint keeping clear of Scroll to Explore
      samples.push({
        scroll: sPathJoin * 0.5,
        x: (heroCenter.x + joinPt.x) * 0.5 + (isDesktop ? 18 : 8) - heroBallWidth / 2,
        y: (heroCenter.y + joinPt.y) * 0.5 - baseHeight / 2,
        scale: isDesktop ? 0.66 : 0.64,
        rotate: isDesktop ? 4 : 3,
      });

      const baseScaleStart = isDesktop ? 0.44 : 0.45;
      const baseScaleMid = isDesktop ? 0.34 : 0.37;
      const baseScaleEnd = isDesktop ? 0.38 : 0.40;

      for (let i = 0; i <= totalSamples; i++) {
        const u = i / totalSamples;
        const pathT = joinT + (1 - joinT) * u;
        const pt = pathEl.getPointAtLength(pathT * totalLen);
        const scrollVal = sPathJoin + (sEnd - sPathJoin) * u;

        const scale =
          u < 0.5
            ? baseScaleStart + (baseScaleMid - baseScaleStart) * (u / 0.5)
            : baseScaleMid + (baseScaleEnd - baseScaleMid) * ((u - 0.5) / 0.5);

        const rotate = isDesktop
          ? 11 * Math.cos(u * Math.PI * 2.1) - 2
          : 7 * Math.cos(u * Math.PI * 1.8);

        samples.push({
          scroll: scrollVal,
          x: pt.x - heroBallWidth / 2,
          y: pt.y - baseHeight / 2,
          scale,
          rotate,
        });
      }

      // Enforce strict monotonicity on scroll domain
      for (let i = 1; i < samples.length; i++) {
        if (samples[i].scroll <= samples[i - 1].scroll + 2) {
          samples[i].scroll = samples[i - 1].scroll + 2;
        }
      }

      const dots: Point[] = isDesktop
        ? [ribbonAnchors[2], ribbonAnchors[4], ribbonAnchors[5]]
        : [ribbonAnchors[2], ribbonAnchors[3]];

      setStage({
        width: w,
        height: cRect.height,
        heroBallWidth,
        ribbonD,
        dots,
        samples,
        heroCenter,
      });
    }
  }, [
    bottomCueRef,
    heroBallRef,
    journeyRef,
    scrollCueRef,
    sectionARef,
    sectionBRef,
    sectionCRef,
  ]);

  useLayoutEffect(() => {
    measureAndBuild();
    const container = journeyRef.current;
    const ro =
      typeof ResizeObserver !== 'undefined' && container
        ? new ResizeObserver(() => measureAndBuild())
        : null;
    if (ro && container) ro.observe(container);

    window.addEventListener('resize', measureAndBuild);
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureAndBuild();
      });
    }

    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener('resize', measureAndBuild);
    };
  }, [journeyRef, measureAndBuild]);

  const domains = useMemo(() => {
    if (!stage || stage.samples.length < 2) {
      return {
        scrolls: [0, 100],
        xs: [0, 0],
        ys: [0, 0],
        scales: [1, 1],
        rotates: [-6, -6],
      };
    }
    return {
      scrolls: stage.samples.map((s) => s.scroll),
      xs: stage.samples.map((s) => s.x),
      ys: stage.samples.map((s) => s.y),
      scales: stage.samples.map((s) => s.scale),
      rotates: stage.samples.map((s) => s.rotate),
    };
  }, [stage]);

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, {
    stiffness: 185,
    damping: 28,
    mass: 0.3,
  });

  const x = useTransform(smoothScroll, domains.scrolls, domains.xs);
  const y = useTransform(smoothScroll, domains.scrolls, domains.ys);
  const scale = useTransform(smoothScroll, domains.scrolls, domains.scales);
  const rotate = useTransform(smoothScroll, domains.scrolls, domains.rotates);

  const heroBallWidth = stage?.heroBallWidth ?? 375;
  const baseHeight = heroBallWidth * (520 / 820);
  const staticX = (stage?.heroCenter.x ?? 0) - heroBallWidth / 2;
  const staticY = (stage?.heroCenter.y ?? 0) - baseHeight / 2;

  return (
    <>
      {/* Hidden sampler path always mounted so getPointAtLength works synchronously */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="pointer-events-none absolute opacity-0"
      >
        <path ref={hiddenPathRef} d="" />
      </svg>

      {stage && (
        <>
          {/* Subtle Blush-Pink Curved Connecting S-Path (above z-0 blobs, below z-20 copy/buttons) */}
          <svg
            width={stage.width}
            height={stage.height}
            viewBox={`0 0 ${stage.width} ${stage.height}`}
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 overflow-visible"
          >
            <path
              d={stage.ribbonD}
              stroke="#EEA2AE"
              strokeWidth={stage.width >= 768 ? 2.5 : 2}
              strokeLinecap="round"
            />

            {stage.dots.map((dot, idx) => (
              <g key={idx}>
                <circle cx={dot.x} cy={dot.y} r="6.5" fill="#FAF6F0" />
                <circle cx={dot.x} cy={dot.y} r="4" fill="#6F1B29" />
              </g>
            ))}
          </svg>

          {/* Independently Rendered Studio-Lit Traveling Football */}
          <motion.div
            aria-hidden="true"
            style={{
              width: heroBallWidth,
              height: baseHeight,
              x: shouldReduceMotion ? staticX : x,
              y: shouldReduceMotion ? staticY : y,
              scale: shouldReduceMotion ? 1 : scale,
              rotate: shouldReduceMotion ? -7 : rotate,
              transformOrigin: 'center center',
            }}
            className="pointer-events-none select-none absolute top-0 left-0 z-30 will-change-transform"
          >
            <EditorialFootball className="w-full h-full" />
          </motion.div>
        </>
      )}
    </>
  );
}
