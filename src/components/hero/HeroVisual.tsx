"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const PENGUIN_NODES = [
  { id: "crown", x: 250, y: 64, r: 4, primary: true },
  { id: "head-l", x: 214, y: 88, r: 3, primary: false },
  { id: "head-r", x: 286, y: 88, r: 3, primary: false },
  { id: "beak-tip", x: 250, y: 124, r: 4.5, primary: true },
  { id: "neck-l", x: 204, y: 142, r: 3, primary: false },
  { id: "neck-r", x: 296, y: 142, r: 3, primary: false },
  { id: "chest-top", x: 250, y: 162, r: 3.5, primary: false },
  { id: "wing-l-top", x: 168, y: 184, r: 3.5, primary: true },
  { id: "wing-r-top", x: 332, y: 184, r: 3.5, primary: true },
  { id: "chest-l", x: 208, y: 218, r: 3, primary: false },
  { id: "chest-r", x: 292, y: 218, r: 3, primary: false },
  { id: "core", x: 250, y: 232, r: 4.5, primary: true },
  { id: "wing-l-tip", x: 150, y: 274, r: 3, primary: false },
  { id: "wing-r-tip", x: 350, y: 274, r: 3, primary: false },
  { id: "belly-l", x: 204, y: 292, r: 3, primary: false },
  { id: "belly-r", x: 296, y: 292, r: 3, primary: false },
  { id: "base-c", x: 250, y: 316, r: 3.5, primary: false },
  { id: "foot-l", x: 208, y: 344, r: 3.5, primary: true },
  { id: "foot-r", x: 292, y: 344, r: 3.5, primary: true },
];

const PENGUIN_EDGES: [number, number][] = [
  [0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [0, 3],
  [1, 4], [2, 5], [3, 4], [3, 5], [3, 6], [4, 6], [5, 6],
  [4, 7], [5, 8], [7, 9], [8, 10], [4, 9], [5, 10], [6, 9], [6, 10],
  [6, 11], [9, 11], [10, 11],
  [7, 12], [8, 13], [9, 12], [10, 13], [12, 14], [13, 15],
  [9, 14], [10, 15], [11, 14], [11, 15], [11, 16],
  [14, 16], [15, 16], [14, 17], [16, 17], [15, 18], [16, 18],
];

// Subtle dotted world map grid points (abstracted continents)
const WORLD_DOTS: [number, number][] = [
  // North America
  [55, 95], [70, 95], [85, 95], [65, 110], [80, 110], [95, 110], [110, 110],
  [75, 125], [90, 125], [105, 125], [85, 140], [100, 140], [95, 155],
  // South America
  [125, 200], [140, 200], [130, 215], [145, 215], [135, 230], [150, 230],
  [135, 245], [140, 260], [135, 275],
  // Europe
  [235, 85], [250, 85], [265, 85], [240, 100], [255, 100], [270, 100], [245, 115], [260, 115],
  // Africa
  [240, 155], [255, 155], [270, 155], [245, 170], [260, 170], [275, 170],
  [255, 185], [270, 185], [260, 200], [265, 215],
  // Asia & South Asia (Bangladesh cluster around x:355, y:150)
  [305, 95], [320, 95], [335, 95], [350, 95], [365, 95], [380, 95],
  [315, 110], [330, 110], [345, 110], [360, 110], [375, 110], [390, 110],
  [325, 125], [340, 125], [355, 125], [370, 125], [385, 125],
  [340, 140], [355, 140], [370, 140], [385, 140], [355, 155], [370, 155],
  // Oceania
  [405, 235], [420, 235], [415, 250], [430, 250],
];

const BAR_TELEMETRY = [
  { label: "DEB", h: 34 },
  { label: "ARC", h: 26 },
  { label: "FED", h: 22 },
  { label: "NIX", h: 14 },
  { label: "SUS", h: 11 },
];

export function HeroVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[520px] select-none">
      {/* Frame */}
      <div className="relative overflow-hidden rounded-sm border border-[#243330] bg-[#0C1518]/90 p-4 shadow-2xl">
        {/* Top Terminal Bar */}
        <div className="mb-3 flex items-center justify-between border-b border-[#243330] pb-2.5 font-mono text-[11px] text-[#A4B0AA]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#9BEE50]" />
            <span>TUXSTATS_NODE_GRAPH // v1.0</span>
          </div>
          <span className="text-[#55C95A]">23.81°N 90.41°E → GLOBAL</span>
        </div>

        <svg
          viewBox="0 0 500 385"
          className="h-auto w-full"
          role="img"
          aria-label="Abstract low-poly penguin constructed from interconnected data nodes over a dotted world map"
        >
          <defs>
            <radialGradient id="penguinGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#9BEE50" stopOpacity="0.16" />
              <stop offset="65%" stopColor="#55C95A" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#050B0D" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="polyFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#101C1F" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0C1518" stopOpacity="0.7" />
            </linearGradient>
          </defs>

          {/* Subtle coordinate grid */}
          <g stroke="#243330" strokeWidth="0.6" strokeOpacity="0.45">
            <line x1="0" y1="95" x2="500" y2="95" />
            <line x1="0" y1="190" x2="500" y2="190" />
            <line x1="0" y1="285" x2="500" y2="285" />
            <line x1="125" y1="0" x2="125" y2="385" />
            <line x1="250" y1="0" x2="250" y2="385" />
            <line x1="375" y1="0" x2="375" y2="385" />
          </g>

          {/* Dotted World Map Backdrop */}
          <g>
            {WORLD_DOTS.map(([cx, cy], idx) => (
              <circle
                key={`dot-${idx}`}
                cx={cx}
                cy={cy}
                r="1.6"
                fill="#A4B0AA"
                fillOpacity="0.22"
              />
            ))}
            {/* Bangladesh Origin Anchor (Dhaka) */}
            <circle cx="355" cy="148" r="3.5" fill="#9BEE50" fillOpacity="0.9" />
            {!prefersReducedMotion && (
              <motion.circle
                cx="355"
                cy="148"
                r="4"
                stroke="#9BEE50"
                strokeWidth="1"
                fill="none"
                animate={{ r: [4, 15], opacity: [0.8, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            {/* Global Research Arcs from Bangladesh */}
            <path
              d="M355 148 Q 305 100 255 105"
              stroke="#55C95A"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="3 3"
              fill="none"
            />
            <path
              d="M355 148 Q 225 65 95 120"
              stroke="#55C95A"
              strokeOpacity="0.25"
              strokeWidth="1"
              strokeDasharray="3 3"
              fill="none"
            />
            <path
              d="M355 148 Q 390 190 415 238"
              stroke="#55C95A"
              strokeOpacity="0.3"
              strokeWidth="1"
              strokeDasharray="3 3"
              fill="none"
            />
          </g>

          {/* Ambient Glow Behind Penguin */}
          <circle cx="250" cy="210" r="150" fill="url(#penguinGlow)" />

          {/* Low-Poly Facets */}
          <g fill="url(#polyFill)" stroke="#243330" strokeWidth="0.75">
            <polygon points="250,64 214,88 250,124" />
            <polygon points="250,64 286,88 250,124" />
            <polygon points="214,88 204,142 250,124" />
            <polygon points="286,88 296,142 250,124" />
            <polygon points="250,124 204,142 250,162" />
            <polygon points="250,124 296,142 250,162" />
            <polygon points="204,142 168,184 208,218" />
            <polygon points="296,142 332,184 292,218" />
            <polygon points="250,162 208,218 250,232" />
            <polygon points="250,162 292,218 250,232" />
            <polygon points="168,184 150,274 208,218" />
            <polygon points="332,184 350,274 292,218" />
            <polygon points="208,218 204,292 250,232" />
            <polygon points="292,218 296,292 250,232" />
            <polygon points="250,232 204,292 250,316" />
            <polygon points="250,232 296,292 250,316" />
          </g>

          {/* Beak Accent Facet */}
          <polygon
            points="250,112 262,124 250,136 238,124"
            fill="#9BEE50"
            fillOpacity="0.24"
            stroke="#9BEE50"
            strokeWidth="1"
          />

          {/* Interconnecting Edges */}
          <g>
            {PENGUIN_EDGES.map(([a, b], idx) => {
              const na = PENGUIN_NODES[a];
              const nb = PENGUIN_NODES[b];
              return (
                <line
                  key={`edge-${idx}`}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke="#55C95A"
                  strokeOpacity="0.55"
                  strokeWidth="1.15"
                />
              );
            })}
          </g>

          {/* Data Nodes */}
          <g>
            {PENGUIN_NODES.map((node, idx) => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill={node.primary ? "#9BEE50" : "#F5F7F4"}
                  stroke="#050B0D"
                  strokeWidth="1.2"
                />
                {node.primary && !prefersReducedMotion && (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={node.r}
                    stroke="#9BEE50"
                    strokeWidth="1"
                    fill="none"
                    animate={{ r: [node.r, node.r + 7], opacity: [0.65, 0] }}
                    transition={{
                      duration: 2.6,
                      delay: idx * 0.2,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                )}
              </g>
            ))}
          </g>

          {/* Mini Telemetry Spark Bars (Bottom Left) */}
          <g transform="translate(18, 295)">
            <rect
              x="0"
              y="0"
              width="112"
              height="68"
              rx="2"
              fill="#050B0D"
              fillOpacity="0.82"
              stroke="#243330"
            />
            <text
              x="8"
              y="14"
              fill="#A4B0AA"
              fontSize="7.5"
              fontFamily="monospace"
            >
              DISTRO_TAXONOMY
            </text>
            {BAR_TELEMETRY.map((bar, idx) => (
              <g key={bar.label} transform={`translate(${10 + idx * 19}, 54)`}>
                <rect
                  x="0"
                  y={-bar.h}
                  width="11"
                  height={bar.h}
                  fill={idx === 0 ? "#9BEE50" : "#55C95A"}
                  fillOpacity={idx === 0 ? 0.9 : 0.5}
                />
                <text
                  x="5.5"
                  y="9"
                  textAnchor="middle"
                  fill="#6F7D77"
                  fontSize="6.5"
                  fontFamily="monospace"
                >
                  {bar.label}
                </text>
              </g>
            ))}
          </g>

          {/* Mini Status Card (Bottom Right) */}
          <g transform="translate(358, 305)">
            <rect
              x="0"
              y="0"
              width="124"
              height="58"
              rx="2"
              fill="#050B0D"
              fillOpacity="0.82"
              stroke="#243330"
            />
            <text
              x="10"
              y="16"
              fill="#9BEE50"
              fontSize="7.5"
              fontFamily="monospace"
            >
              BD_SURVEY_2026
            </text>
            <text
              x="10"
              y="32"
              fill="#F5F7F4"
              fontSize="9.5"
              fontFamily="sans-serif"
              fontWeight="600"
            >
              Status: Underway
            </text>
            <text
              x="10"
              y="46"
              fill="#A4B0AA"
              fontSize="7.5"
              fontFamily="monospace"
            >
              Open Methodology
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
