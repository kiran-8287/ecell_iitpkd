import { useEffect, useId, useRef, useState } from 'react';

// Each bank fans between two hand-drawn boundaries. The uneven intervals
// suggest slopes around an open pass without presenting a geographic map.
const intervals = [0, .064, .12, .185, .26, .328, .403, .469, .541, .603, .677, .741, .813, .888, .95, 1];

function makeContours(outerEdge, innerEdge) {
  return intervals.map((fraction) => {
    const points = outerEdge.map((point, index) => (
      Math.round(point + fraction * (innerEdge[index] - point))
    ));
    const curves = [];
    for (let index = 2; index < points.length; index += 6) {
      curves.push(`C ${points.slice(index, index + 6).join(' ')}`);
    }
    return `M ${points[0]} ${points[1]} ${curves.join(' ')}`;
  });
}

const upperBank = makeContours(
  [
    -26, 48,
    20, 31, 55, 35, 87, 28,
    116, 22, 133, 10, 155, 24,
    190, 40, 201, 61, 239, 66,
    274, 71, 282, 80, 317, 90,
    365, 104, 410, 111, 477, 125,
  ],
  [
    -26, 321,
    20, 295, 55, 296, 87, 277,
    116, 254, 133, 241, 155, 231,
    190, 220, 201, 226, 239, 202,
    274, 181, 282, 170, 317, 161,
    365, 149, 410, 137, 477, 136,
  ],
);

const lowerBank = makeContours(
  [
    166, 525,
    201, 511, 232, 498, 266, 486,
    302, 470, 327, 456, 365, 448,
    395, 432, 430, 421, 464, 408,
    492, 393, 510, 376, 550, 361,
    605, 333, 645, 346, 741, 330,
  ],
  [
    166, 391,
    201, 361, 232, 362, 266, 332,
    302, 303, 327, 312, 365, 278,
    395, 248, 430, 265, 464, 225,
    492, 193, 510, 161, 550, 156,
    605, 150, 645, 117, 741, 93,
  ],
);

const trace = 'M -24 354 C 38 334 88 315 142 294 C 194 274 243 251 296 237 '
  + 'C 354 222 400 218 445 186 C 488 156 498 137 547 117 C 602 95 648 69 744 45';

export default function PalakkadPass() {
  const art = useRef(null);
  const fade = useId();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = art.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    const skipMotion = () => reducedMotion.matches || connection?.saveData || document.hidden;

    if (skipMotion() || !window.IntersectionObserver) return;

    let started = false;
    let detached = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (detached) return;
      if (!entry.isIntersecting && started) finish();
      if (entry.isIntersecting && !started && !skipMotion()) {
        started = true;
        setPlaying(true);
      }
    });

    function detach() {
      if (detached) return;
      detached = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', stopWhenNeeded);
      reducedMotion.removeEventListener('change', stopWhenNeeded);
      connection?.removeEventListener?.('change', stopWhenNeeded);
      element.removeEventListener('animationend', stopAfterTrace);
    }

    function finish() {
      detach();
      setPlaying(false);
    }

    function stopWhenNeeded() {
      if (skipMotion()) finish();
    }

    function stopAfterTrace(event) {
      if (event.animationName === 'palakkad-pass-trace') finish();
    }

    observer.observe(element);
    document.addEventListener('visibilitychange', stopWhenNeeded);
    reducedMotion.addEventListener('change', stopWhenNeeded);
    connection?.addEventListener?.('change', stopWhenNeeded);
    element.addEventListener('animationend', stopAfterTrace);
    return detach;
  }, []);

  return (
    <div className={`palakkad-pass${playing ? ' palakkad-pass--playing' : ''}`} ref={art} aria-hidden="true">
      <svg viewBox="0 0 720 360" preserveAspectRatio="xMidYMid slice" fill="none" focusable="false">
        <defs>
          <linearGradient id={fade} x1="425" x2="477" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={`${fade}-bank`} x="0" y="0" width="720" height="360" maskUnits="userSpaceOnUse">
            <rect width="720" height="360" fill={`url(#${fade})`} />
          </mask>
        </defs>
        <g mask={`url(#${fade}-bank)`}>
          <g className="palakkad-pass__bank palakkad-pass__bank--upper">
            {upperBank.map((path) => <path key={path} d={path} vectorEffect="non-scaling-stroke" />)}
          </g>
        </g>
        <g className="palakkad-pass__bank palakkad-pass__bank--lower">
          {lowerBank.map((path) => <path key={path} d={path} vectorEffect="non-scaling-stroke" />)}
        </g>
        <path className="palakkad-pass__underlay" d={trace} vectorEffect="non-scaling-stroke" />
        <path className="palakkad-pass__trace" d={trace} pathLength="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
