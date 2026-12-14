import { motion, useMotionValue, useSpring } from 'framer-motion';
import { memo, useEffect, useId, useRef } from 'react';

/*
  Avatar ilustrado do Mateus: cabelo castanho cacheado, sorriso aberto,
  barba rala, camiseta preta e camisa xadrez azul.
  Desenhado em SVG para ficar nítido em qualquer tamanho e trocar de cor com o tema.
*/

const C = {
  line: '#1b1410',
  skin: '#f2c8a6',
  skinShade: '#dea283',
  skinLight: '#f9dcc4',
  hair: '#5b3a22',
  hairDark: '#3d2614',
  hairLight: '#9a6a3c',
  brow: '#3e2716',
  iris: '#4a2e1a',
  mouth: '#7a2c25',
  tee: '#1c1c1e',
  plaid: '#3c5d92',
  plaidDark: '#243f6b',
  plaidLight: '#c9d6ea',
};

const crops = {
  full: '0 0 200 200',
  head: '38 12 124 124',
};

/* Contorno do cabelo: pontos em sentido horário; cada trecho vira um arco (cacho). */
const hairTop: [number, number][] = [
  [63, 92], [55, 79], [54, 63], [61, 48], [73, 36], [89, 28], [107, 25], [124, 29],
  [137, 39], [146, 54], [147, 71], [140, 89],
];
/* Franja: da direita para a esquerda, mechas caindo na testa */
const hairFringe: [number, number][] = [
  [134, 72], [126, 78], [117, 70], [107, 79], [97, 71], [86, 79], [77, 71], [69, 79], [63, 92],
];

function arcPath(points: [number, number][], factor = 0.62) {
  let d = '';
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const r = Math.hypot(x1 - x0, y1 - y0) * factor;
    d += ` A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x1} ${y1}`;
  }
  return d;
}

const hairOutline =
  `M${hairTop[0][0]} ${hairTop[0][1]}` + arcPath(hairTop) + ` L${hairFringe[0][0]} ${hairFringe[0][1]}` + arcPath([hairTop[hairTop.length - 1], ...hairFringe].slice(1), 0.6) + ' Z';

/* Cachos desenhados por dentro (traço escuro) e brilhos (traço claro) */
const curlStrokes = [
  'M70 52 q6 -6 12 0 q4 6 -2 9',
  'M88 40 q7 -5 13 1 q3 6 -3 8',
  'M108 37 q7 -4 12 2 q2 6 -4 8',
  'M126 46 q6 -3 10 3 q1 6 -5 7',
  'M64 70 q5 -6 11 -2 q3 5 -2 8',
  'M80 58 q6 -5 11 0',
  'M98 54 q6 -5 12 0 q3 5 -3 7',
  'M118 58 q5 -5 11 0',
  'M136 66 q4 -5 9 -1',
];
const curlShine = [
  'M74 44 q5 -5 11 -3',
  'M93 33 q6 -4 12 -2',
  'M113 31 q5 -3 10 0',
  'M131 42 q4 -2 7 2',
  'M60 60 q3 -5 8 -6',
  'M102 47 q5 -3 9 -1',
];

export const Avatar = memo(function Avatar({
  crop = 'full',
  background = true,
  track = false,
  className = '',
}: {
  crop?: keyof typeof crops;
  background?: boolean;
  /** Os olhos acompanham o cursor */
  track?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const ref = useRef<SVGSVGElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const ex = useSpring(px, { stiffness: 200, damping: 20 });
  const ey = useSpring(py, { stiffness: 200, damping: 20 });

  useEffect(() => {
    if (!track) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * 0.45);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 400);
        px.set((dx / d) * 2.2 * k);
        py.set((dy / d) * 1.6 * k);
      });
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, [track, px, py]);

  const clipBody = `av-body-${uid}`;
  const clipPlaid = `av-plaid-${uid}`;

  return (
    <svg
      ref={ref}
      className={`avatar ${className}`}
      viewBox={crops[crop]}
      role="img"
      aria-label="Avatar ilustrado de Mateus Möller"
    >
      <defs>
        <clipPath id={clipBody}>
          <circle cx="100" cy="112" r="80" />
        </clipPath>
        <clipPath id={clipPlaid}>
          <path d="M18 200 C22 166 52 150 80 146 L88 166 L76 200 Z M182 200 C178 166 148 150 120 146 L112 166 L124 200 Z" />
        </clipPath>
      </defs>

      {background && <circle className="avatar-bg" cx="100" cy="112" r="80" />}

      {/* Corpo */}
      <g clipPath={`url(#${clipBody})`}>
        {/* camiseta preta */}
        <path d="M40 200 C44 170 66 152 88 148 L112 148 C134 152 156 170 160 200 Z" fill={C.tee} />
        {/* camisa xadrez */}
        <path
          d="M18 200 C22 166 52 150 80 146 L88 166 L76 200 Z M182 200 C178 166 148 150 120 146 L112 166 L124 200 Z"
          fill={C.plaid}
          stroke={C.line}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <g clipPath={`url(#${clipPlaid})`} strokeLinecap="square">
          {[30, 46, 62, 138, 154, 170].map((x) => (
            <path key={`v${x}`} d={`M${x} 140 V200`} stroke={C.plaidDark} strokeWidth="6" opacity="0.85" />
          ))}
          {[160, 176, 192].map((y) => (
            <path key={`h${y}`} d={`M10 ${y} H190`} stroke={C.plaidDark} strokeWidth="6" opacity="0.7" />
          ))}
          {[38, 54, 146, 162].map((x) => (
            <path key={`l${x}`} d={`M${x} 140 V200`} stroke={C.plaidLight} strokeWidth="1.6" opacity="0.8" />
          ))}
          {[168, 184].map((y) => (
            <path key={`lh${y}`} d={`M10 ${y} H190`} stroke={C.plaidLight} strokeWidth="1.6" opacity="0.7" />
          ))}
        </g>
        {/* gola da camiseta */}
        <path d="M86 148 C90 160 110 160 114 148" fill="none" stroke="#3a3a3e" strokeWidth="3" />
      </g>

      {/* Pescoço */}
      <path d="M84 122 L84 148 C92 156 108 156 116 148 L116 122 Z" fill={C.skin} stroke={C.line} strokeWidth="2" />
      <path d="M84 130 C94 142 106 142 116 130 L116 140 C106 147 94 147 84 140 Z" fill={C.skinShade} />

      {/* Orelhas */}
      <ellipse cx="63" cy="98" rx="7.5" ry="11" fill={C.skin} stroke={C.line} strokeWidth="2" />
      <ellipse cx="137" cy="98" rx="7.5" ry="11" fill={C.skin} stroke={C.line} strokeWidth="2" />
      <path d="M61 92 Q58 98 62 104" fill="none" stroke={C.skinShade} strokeWidth="2" strokeLinecap="round" />
      <path d="M139 92 Q142 98 138 104" fill="none" stroke={C.skinShade} strokeWidth="2" strokeLinecap="round" />

      {/* Rosto */}
      <path
        d="M64 88 C64 60 80 46 100 46 C120 46 136 60 136 88 C136 110 128 128 114 137 C108 141 92 141 86 137 C72 128 64 110 64 88 Z"
        fill={C.skin}
        stroke={C.line}
        strokeWidth="2.2"
      />
      {/* sombra lateral e brilho */}
      <path d="M126 76 C134 96 130 120 114 136 C124 120 128 100 126 76 Z" fill={C.skinShade} opacity="0.7" />
      <path d="M74 76 C70 86 70 98 74 106" fill="none" stroke={C.skinLight} strokeWidth="4" strokeLinecap="round" opacity="0.8" />

      {/* barba rala */}
      <path d="M78 116 C80 136 120 136 122 116 C118 128 110 134 100 134 C90 134 82 128 78 116 Z" fill="#8a6248" opacity="0.28" />
      <path d="M89 113 Q100 109 111 113 Q100 115 89 113 Z" fill="#8a6248" opacity="0.35" />

      {/* bochechas */}
      <circle cx="76" cy="108" r="6" fill="#ec9d86" opacity="0.38" />
      <circle cx="124" cy="108" r="6" fill="#ec9d86" opacity="0.38" />

      {/* Sobrancelhas */}
      <path d="M75 82 Q83 77 92 81" fill="none" stroke={C.brow} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M108 81 Q117 77 125 82" fill="none" stroke={C.brow} strokeWidth="3.6" strokeLinecap="round" />

      {/* Olhos (piscam via CSS) */}
      <g className="avatar-eyes">
        <path d="M77 93 Q84 86 91 93 Q84 97 77 93 Z" fill="#fff" />
        <path d="M109 93 Q116 86 123 93 Q116 97 109 93 Z" fill="#fff" />
        <motion.g style={{ x: ex, y: ey }}>
          <circle cx="84" cy="92.2" r="3.3" fill={C.iris} />
          <circle cx="116" cy="92.2" r="3.3" fill={C.iris} />
          <circle cx="85.2" cy="91" r="1" fill="#fff" />
          <circle cx="117.2" cy="91" r="1" fill="#fff" />
        </motion.g>
        <path d="M76.5 93 Q84 85.5 91.5 93" fill="none" stroke={C.line} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M108.5 93 Q116 85.5 123.5 93" fill="none" stroke={C.line} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M79 97.5 Q84 99.5 89 97.5" fill="none" stroke={C.skinShade} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M111 97.5 Q116 99.5 121 97.5" fill="none" stroke={C.skinShade} strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Nariz */}
      <path d="M100 95 Q96.5 105 97.5 109 Q100.5 111.5 104 109" fill="none" stroke="#b9805f" strokeWidth="1.8" strokeLinecap="round" />

      {/* Sorriso */}
      <path d="M83 117 Q100 135 117 117 Q100 121 83 117 Z" fill={C.mouth} stroke={C.line} strokeWidth="2" strokeLinejoin="round" />
      <path d="M85.5 118 Q100 121.5 114.5 118 L113.2 121.2 Q100 125 86.8 121.2 Z" fill="#fff" />
      <path d="M92 127.5 Q100 130 108 127.5" fill="none" stroke="#e0796c" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      <path d="M78 111 Q79.5 118 84 122" fill="none" stroke={C.skinShade} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M122 111 Q120.5 118 116 122" fill="none" stroke={C.skinShade} strokeWidth="1.8" strokeLinecap="round" />

      {/* sombra do cabelo na testa */}
      <path d="M68 70 C84 80 116 80 132 68 C124 78 112 82 100 82 C88 82 76 78 68 70 Z" fill={C.skinShade} opacity="0.55" />

      {/* Cabelo cacheado */}
      <g className="avatar-hair">
        <path d={hairOutline} fill={C.hair} stroke={C.line} strokeWidth="2.2" strokeLinejoin="round" />
        {/* volume mais escuro perto da raiz */}
        <path d="M70 66 C80 54 120 52 132 64 C122 58 82 58 70 66 Z" fill={C.hairDark} opacity="0.6" />
        {curlStrokes.map((d, i) => (
          <path key={`s${i}`} d={d} fill="none" stroke={C.hairDark} strokeWidth="2.4" strokeLinecap="round" />
        ))}
        {curlShine.map((d, i) => (
          <path key={`h${i}`} d={d} fill="none" stroke={C.hairLight} strokeWidth="2" strokeLinecap="round" opacity="0.95" />
        ))}
      </g>
    </svg>
  );
});
