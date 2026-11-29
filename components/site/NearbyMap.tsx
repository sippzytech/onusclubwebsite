'use client'

import { motion, useReducedMotion } from 'motion/react'

// Apple Maps-style night map for the nearby-alerts feature. A customer walks
// up Tweede Leliedwarsstraat, turns onto Westerstraat and enters Café Bloom's
// geofence; the ring lights up and the lock-screen banner slides in.
//
// Every animated layer shares one loop and is keyed to the same `times`, so
// the walk, the trail, the geofence and the banner stay in step.

const LOOP = 9
// Route in map units: up the side street, then right along the main street.
// The route uses the middle side street (x 430), so it stays in frame when
// a narrow screen crops the left of the map.
const START = { x: 430, y: 300 }
const CORNER = { x: 430, y: 172 }
const END = { x: 632, y: 172 }
const SHOP = { x: 700, y: 132 }
const FENCE_R = 96

// Walk occupies 4–62% of the loop; the side street is ~39% of the distance,
// and the geofence edge is crossed ~91% of the way along.
const T = { appear: 0.04, corner: 0.27, arrive: 0.62, enter: 0.56, leave: 0.93 }

export default function NearbyMap() {
  const reduce = useReducedMotion()
  const loop = { duration: LOOP, repeat: Infinity, ease: 'linear' as const }
  // Reduced motion: hold the "arrived" frame.
  const still = reduce ? { duration: 0 } : undefined

  return (
    <div className="relative h-[220px] w-full overflow-hidden rounded-2xl bg-[#1b2420] sm:h-[260px]">
      <motion.svg
        viewBox="0 40 820 300"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 h-full w-full"
        animate={reduce ? undefined : { scale: [1, 1.08, 1.08, 1], x: [0, -14, -14, 0] }}
        transition={reduce ? undefined : { duration: LOOP, repeat: Infinity, ease: 'easeInOut', times: [0, 0.6, 0.9, 1] }}
        aria-hidden
      >
        {/* Building blocks */}
        <g fill="#222d28">
          {[
            [0, 40, 120, 110], [180, 40, 220, 110], [460, 40, 140, 70], [760, 40, 120, 110],
            [0, 200, 120, 80], [180, 200, 220, 80], [460, 200, 200, 80], [760, 200, 120, 80],
          ].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="6" />)}
          {/* Small building footprints for texture */}
          {Array.from({ length: 18 }, (_, i) => (
            <rect key={`b${i}`} x={190 + (i % 6) * 34} y={i < 6 ? 52 : i < 12 ? 90 : 212} width="26" height="24" rx="3" fill="#26322c" />
          ))}
        </g>
        {/* Park (Noorderplantsoen) */}
        <path d="M460 116 h140 v32 h-140z M612 40 h120 v108 h-120z" fill="#203a2a" />
        <text x="672" y="96" textAnchor="middle" fontSize="11" fill="#5f8a6c" fontWeight="600">Park</text>

        {/* Canal */}
        <path d="M-20 318 C 200 300, 420 336, 640 312 S 860 300, 900 306" stroke="#1d3a4c" strokeWidth="30" fill="none" />
        <text x="300" y="322" fontSize="11" fill="#5b88a6" fontWeight="600" letterSpacing="1">PRINSENGRACHT</text>

        {/* Streets: casing then fill, Apple Maps night style */}
        <g fill="none" strokeLinecap="round">
          <path d="M-20 172 H900" stroke="#2b3631" strokeWidth="26" />
          <path d="M-20 172 H900" stroke="#3d4a43" strokeWidth="20" />
          {[150, 430, 730].map(x => (
            <g key={x}>
              <path d={`M${x} 30 V330`} stroke="#29342f" strokeWidth="16" />
              <path d={`M${x} 30 V330`} stroke="#34403a" strokeWidth="12" />
            </g>
          ))}
        </g>
        <text x="470" y="176" fontSize="10.5" fill="#9aa59f" fontWeight="600" letterSpacing="0.5">Westerstraat</text>
        <text x="426" y="250" fontSize="9.5" fill="#86918b" fontWeight="600" transform="rotate(-90 426 250)" textAnchor="middle">2e Leliedwarsstraat</text>

        {/* Route: faint full path, then the walked part drawing on top */}
        <path d={`M${START.x} ${START.y} V${CORNER.y} H${END.x}`} stroke="#5fb6ff" strokeOpacity="0.25" strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" fill="none" />
        <motion.path
          d={`M${START.x} ${START.y} V${CORNER.y} H${END.x}`}
          stroke="#5fb6ff"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={reduce ? { pathLength: 1 } : { pathLength: [0, 0, 0.21, 1, 1, 0], opacity: [0, 1, 1, 1, 1, 0] }}
          transition={still ?? { ...loop, times: [0, T.appear, T.corner, T.arrive, T.leave, 1] }}
        />

        {/* Geofence */}
        <motion.circle
          cx={SHOP.x}
          cy={SHOP.y}
          r={FENCE_R}
          stroke="#C8A24A"
          strokeWidth="1.5"
          strokeDasharray="5 6"
          animate={reduce ? { fill: 'rgba(200,162,74,0.16)' } : { fill: ['rgba(200,162,74,0.04)', 'rgba(200,162,74,0.04)', 'rgba(200,162,74,0.18)', 'rgba(200,162,74,0.18)', 'rgba(200,162,74,0.04)'], strokeOpacity: [0.4, 0.4, 1, 1, 0.4] }}
          transition={still ?? { ...loop, times: [0, T.enter, T.enter + 0.04, T.leave, 1] }}
        />
        {!reduce && (
          <motion.circle
            cx={SHOP.x}
            cy={SHOP.y}
            r={FENCE_R}
            fill="none"
            stroke="#C8A24A"
            strokeWidth="2"
            animate={{ scale: [1, 1, 1.25, 1.25], opacity: [0, 0, 0.8, 0] }}
            transition={{ ...loop, times: [0, T.enter, T.enter + 0.001, T.enter + 0.12] }}
            style={{ transformOrigin: `${SHOP.x}px ${SHOP.y}px` }}
          />
        )}

        {/* Shop pin */}
        <g>
          <path d={`M${SHOP.x} ${SHOP.y + 26} l-9 -14 a17 17 0 1 1 18 0z`} fill="#C8A24A" />
          <circle cx={SHOP.x} cy={SHOP.y - 2} r="13" fill="#14271C" />
          <g transform={`translate(${SHOP.x - 8} ${SHOP.y - 10}) scale(0.68)`}>
            <path d="M5.5 7h10v6a5 5 0 0 1-10 0z" fill="#C8A24A" />
            <path d="M15.5 8.5h1.25a2.75 2.75 0 0 1 0 5.5H15.5" fill="none" stroke="#C8A24A" strokeWidth="1.7" />
          </g>
          <rect x={SHOP.x + 24} y={SHOP.y - 14} width="78" height="22" rx="11" fill="#14271C" stroke="#C8A24A" strokeOpacity="0.5" />
          <text x={SHOP.x + 63} y={SHOP.y + 1} textAnchor="middle" fontSize="11" fill="#F4F1E9" fontWeight="700">Café Bloom</text>
        </g>

        {/* The customer: blue location dot with a soft halo */}
        <motion.g
          animate={
            reduce
              ? { x: END.x, y: END.y }
              : {
                  x: [START.x, START.x, CORNER.x, END.x, END.x, END.x],
                  y: [START.y, START.y, CORNER.y, END.y, END.y, END.y],
                  opacity: [0, 1, 1, 1, 1, 0],
                }
          }
          transition={still ?? { ...loop, ease: 'linear', times: [0, T.appear, T.corner, T.arrive, T.leave, 1] }}
        >
          <motion.circle r="18" fill="#5fb6ff" fillOpacity="0.18" animate={reduce ? undefined : { r: [14, 22, 14] }} transition={{ duration: 1.8, repeat: Infinity }} />
          <circle r="8" fill="#ffffff" />
          <circle r="5.6" fill="#2f8cff" />
        </motion.g>
      </motion.svg>

      {/* Lock-screen banner while inside the geofence */}
      <motion.div
        className="absolute left-3 right-3 top-3 flex items-center gap-3 rounded-[18px] bg-[#f4f1e9]/90 p-2.5 pr-3.5 text-forest shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md sm:right-auto sm:w-[300px]"
        animate={reduce ? { opacity: 1, y: 0 } : { opacity: [0, 0, 1, 1, 0], y: [-18, -18, 0, 0, -18], scale: [0.96, 0.96, 1, 1, 0.96] }}
        transition={still ?? { duration: LOOP, repeat: Infinity, ease: 'easeOut', times: [0, T.enter + 0.02, T.enter + 0.07, T.leave - 0.03, T.leave + 0.02] }}
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-forest font-serif text-[16px] text-cream">B</span>
        <span className="min-w-0 text-[12.5px] leading-snug">
          <span className="flex justify-between gap-3">
            <span className="font-bold">Café Bloom</span>
            <span className="text-muted">now</span>
          </span>
          <span className="block truncate">You’re around the corner ☕ 2 stamps to go</span>
        </span>
      </motion.div>

      {/* Distance chip */}
      <div className="absolute bottom-3 right-3 rounded-full bg-black/45 px-3 py-1.5 text-[11px] font-semibold text-white/85 backdrop-blur">
        Nearby alert · within 100 m
      </div>
    </div>
  )
}
