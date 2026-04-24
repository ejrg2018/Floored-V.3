"use client";

import React, { useState, useMemo, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Search, Bell, ChevronLeft, ChevronDown, Check, Target, Home, User, X, Zap, TrendingUp, TrendingDown, Star, Flame } from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// REAL 2026 EVENT DATA
// ─────────────────────────────────────────────────────────────────────────────

const CITIES = [
  { id: "all", label: "All Cities", flag: "🌎" },
  { id: "lv", label: "Las Vegas", flag: "🎰" },
  { id: "nyc", label: "New York", flag: "🗽" },
  { id: "la", label: "Los Angeles", flag: "🌴" },
  { id: "chi", label: "Chicago", flag: "🏙️" },
  { id: "bos", label: "Boston", flag: "🦞" },
  { id: "okc", label: "Oklahoma City", flag: "⛈️" },
  { id: "phi", label: "Philadelphia", flag: "🔔" },
  { id: "stl", label: "St. Louis", flag: "🌉" },
  { id: "dc", label: "Washington DC", flag: "🏛️" },
  { id: "mia", label: "Miami", flag: "🏖️" },
  { id: "atl", label: "Atlanta", flag: "🍑" },
  { id: "sf", label: "San Francisco", flag: "🌁" },
  { id: "den", label: "Denver", flag: "⛰️" },
  { id: "dal", label: "Dallas", flag: "🤠" },
  { id: "det", label: "Detroit", flag: "🚗" },
  { id: "sea", label: "Seattle", flag: "☕" },
  { id: "nsh", label: "Nashville", flag: "🎸" },
];

const EVENTS = [
  // UFC
  { id: "ufc-328", cat: "UFC", emoji: "🥊", title: "Chimaev vs Strickland", venue: "T-Mobile Arena", city: "Las Vegas", cityId: "lv", date: "Jun 27", daysOut: 64, lowPrice: 342, change: -8.4, heat: "hot" },
  { id: "ufc-wh", cat: "UFC", emoji: "🇺🇸", title: "UFC Freedom 250", venue: "White House South Lawn", city: "Washington DC", cityId: "dc", date: "Jun 14", daysOut: 51, lowPrice: 2850, change: 14.2, heat: "hot" },
  { id: "ufc-329", cat: "UFC", emoji: "🥊", title: "UFC 329", venue: "T-Mobile Arena", city: "Las Vegas", cityId: "lv", date: "Jul 11", daysOut: 78, lowPrice: 285, change: -2.1, heat: "warm" },
  { id: "ufc-330", cat: "UFC", emoji: "🥊", title: "UFC 330", venue: "Xfinity Mobile Arena", city: "Philadelphia", cityId: "phi", date: "Aug 15", daysOut: 113, lowPrice: 198, change: 0.8, heat: "warm" },
  { id: "ufc-fn-moreno", cat: "UFC", emoji: "🥊", title: "Fight Night: Moreno vs Kavanagh", venue: "Arena CDMX", city: "Mexico City", cityId: "other", date: "May 9", daysOut: 15, lowPrice: 124, change: -19.2, heat: "cooling" },

  // NBA Playoffs
  { id: "nba-ecf-g1", cat: "NBA", emoji: "🏀", title: "ECF Game 1", venue: "TD Garden", city: "Boston", cityId: "bos", date: "May 20", daysOut: 26, lowPrice: 485, change: 22.1, heat: "hot" },
  { id: "nba-ecf-g2", cat: "NBA", emoji: "🏀", title: "ECF Game 2", venue: "TD Garden", city: "Boston", cityId: "bos", date: "May 22", daysOut: 28, lowPrice: 425, change: 18.5, heat: "hot" },
  { id: "nba-wcf-g1", cat: "NBA", emoji: "🏀", title: "WCF Game 1", venue: "Paycom Center", city: "Oklahoma City", cityId: "okc", date: "May 19", daysOut: 25, lowPrice: 412, change: 18.4, heat: "hot" },
  { id: "nba-finals-g1", cat: "NBA", emoji: "🏆", title: "NBA Finals Game 1", venue: "Paycom Center", city: "Oklahoma City", cityId: "okc", date: "Jun 3", daysOut: 40, lowPrice: 892, change: 6.8, heat: "hot" },
  { id: "nba-finals-g3", cat: "NBA", emoji: "🏆", title: "NBA Finals Game 3", venue: "TBD", city: "Boston", cityId: "bos", date: "Jun 8", daysOut: 45, lowPrice: 1150, change: 9.2, heat: "hot" },
  { id: "knicks-hawks-g5", cat: "NBA", emoji: "🏀", title: "Knicks vs Hawks G5", venue: "MSG", city: "New York", cityId: "nyc", date: "Apr 29", daysOut: 5, lowPrice: 385, change: 34.1, heat: "hot" },

  // NHL Playoffs
  { id: "nhl-bruins", cat: "NHL", emoji: "🏒", title: "Bruins vs Sabres G4", venue: "TD Garden", city: "Boston", cityId: "bos", date: "Apr 26", daysOut: 2, lowPrice: 228, change: 12.4, heat: "hot" },
  { id: "nhl-flyers", cat: "NHL", emoji: "🏒", title: "Battle of PA: Flyers vs Pens G3", venue: "Wells Fargo Center", city: "Philadelphia", cityId: "phi", date: "Apr 24", daysOut: 0, lowPrice: 312, change: 45.2, heat: "hot" },
  { id: "nhl-oilers", cat: "NHL", emoji: "🏒", title: "Oilers vs Ducks G3", venue: "Rogers Place", city: "Edmonton", cityId: "other", date: "Apr 25", daysOut: 1, lowPrice: 168, change: 8.1, heat: "warm" },
  { id: "nhl-cup-g1", cat: "NHL", emoji: "🏆", title: "Stanley Cup Final G1", venue: "TBD", city: "Denver", cityId: "den", date: "Jun 10", daysOut: 47, lowPrice: 645, change: 4.2, heat: "warm" },

  // F1
  { id: "f1-miami", cat: "F1", emoji: "🏎️", title: "Miami Grand Prix", venue: "Miami Int'l Autodrome", city: "Miami", cityId: "mia", date: "May 3", daysOut: 9, lowPrice: 485, change: -6.2, heat: "cooling" },
  { id: "f1-vegas", cat: "F1", emoji: "🏎️", title: "Las Vegas Grand Prix", venue: "Las Vegas Strip Circuit", city: "Las Vegas", cityId: "lv", date: "Nov 21", daysOut: 211, lowPrice: 892, change: 2.8, heat: "warm" },
  { id: "f1-austin", cat: "F1", emoji: "🏎️", title: "US Grand Prix", venue: "Circuit of the Americas", city: "Austin", cityId: "other", date: "Oct 25", daysOut: 184, lowPrice: 412, change: 1.2, heat: "warm" },

  // Concerts — Stadium
  { id: "harry-styles", cat: "Concert", emoji: "🎤", title: "Harry Styles", venue: "Madison Square Garden", city: "New York", cityId: "nyc", date: "Jun 18", daysOut: 55, lowPrice: 284, change: -3.2, heat: "cooling" },
  { id: "bruno-mars", cat: "Concert", emoji: "🕺", title: "Bruno Mars", venue: "Soldier Field", city: "Chicago", cityId: "chi", date: "May 16", daysOut: 22, lowPrice: 178, change: -14.8, heat: "cooling" },
  { id: "noah-kahan", cat: "Concert", emoji: "🎸", title: "Noah Kahan", venue: "Busch Stadium", city: "St. Louis", cityId: "stl", date: "Aug 2", daysOut: 100, lowPrice: 142, change: 2.1, heat: "warm" },
  { id: "bad-bunny", cat: "Concert", emoji: "🎤", title: "Bad Bunny — DTMF Tour", venue: "SoFi Stadium", city: "Los Angeles", cityId: "la", date: "Jul 24", daysOut: 91, lowPrice: 389, change: 4.5, heat: "warm" },
  { id: "guns-roses", cat: "Concert", emoji: "🎸", title: "Guns N' Roses", venue: "Busch Stadium", city: "St. Louis", cityId: "stl", date: "Aug 16", daysOut: 114, lowPrice: 156, change: -1.8, heat: "warm" },
  { id: "metallica", cat: "Concert", emoji: "🎸", title: "Metallica — M72 Encore", venue: "MetLife Stadium", city: "New York", cityId: "nyc", date: "Aug 22", daysOut: 120, lowPrice: 224, change: 3.8, heat: "warm" },
  { id: "lady-gaga", cat: "Concert", emoji: "🎤", title: "Lady Gaga — Mayhem Ball", venue: "Crypto.com Arena", city: "Los Angeles", cityId: "la", date: "Jul 8", daysOut: 75, lowPrice: 298, change: -5.4, heat: "cooling" },
  { id: "foo-fighters", cat: "Concert", emoji: "🎸", title: "Foo Fighters — Take Cover", venue: "Fenway Park", city: "Boston", cityId: "bos", date: "Jul 15", daysOut: 82, lowPrice: 198, change: -2.1, heat: "warm" },
  { id: "weeknd", cat: "Concert", emoji: "🎤", title: "The Weeknd", venue: "MetLife Stadium", city: "New York", cityId: "nyc", date: "Aug 29", daysOut: 127, lowPrice: 312, change: 6.4, heat: "warm" },
  { id: "phish", cat: "Concert", emoji: "🎸", title: "Phish at Sphere", venue: "Sphere Las Vegas", city: "Las Vegas", cityId: "lv", date: "Sep 5", daysOut: 134, lowPrice: 485, change: 8.2, heat: "warm" },
  { id: "zach-bryan", cat: "Concert", emoji: "🤠", title: "Zach Bryan — Quittin Time", venue: "Enterprise Center", city: "St. Louis", cityId: "stl", date: "May 2", daysOut: 8, lowPrice: 245, change: -11.2, heat: "cooling" },
  { id: "springsteen", cat: "Concert", emoji: "🎸", title: "Bruce Springsteen", venue: "Chase Center", city: "San Francisco", cityId: "sf", date: "Sep 19", daysOut: 148, lowPrice: 412, change: 1.5, heat: "warm" },

  // NFL Preseason / Early Season (Sep 2026)
  { id: "cowboys-eagles", cat: "NFL", emoji: "🏈", title: "Cowboys vs Eagles", venue: "AT&T Stadium", city: "Dallas", cityId: "dal", date: "Sep 13", daysOut: 142, lowPrice: 225, change: 0.8, heat: "warm" },
  { id: "chiefs-opener", cat: "NFL", emoji: "🏈", title: "Chiefs Home Opener", venue: "Arrowhead Stadium", city: "Kansas City", cityId: "other", date: "Sep 10", daysOut: 139, lowPrice: 318, change: 2.4, heat: "warm" },
];

// UFC 328 data — Chimaev vs Strickland
const SECTIONS = [
  { id: "100", name: "Lower Bowl", emoji: "🔥", currentLow: 685, listings: 52, change7d: -4.8, color: "#F97316",
    history: [
      {d:365,p:895},{d:330,p:865},{d:300,p:840},{d:270,p:825},{d:240,p:810},{d:210,p:795},{d:180,p:780},{d:150,p:772},
      {d:120,p:765},{d:90,p:758},{d:75,p:752},{d:60,p:745},{d:50,p:728},{d:42,p:710},{d:35,p:702},{d:28,p:712},{d:21,p:695},{d:14,p:687},{d:7,p:689},{d:0,p:685}
    ] },
  { id: "200", name: "Club Level", emoji: "⭐", currentLow: 445, listings: 134, change7d: -9.2, color: "#8B5CF6",
    history: [
      {d:365,p:580},{d:330,p:562},{d:300,p:548},{d:270,p:535},{d:240,p:525},{d:210,p:518},{d:180,p:512},{d:150,p:508},
      {d:120,p:505},{d:90,p:502},{d:75,p:500},{d:60,p:498},{d:50,p:485},{d:42,p:472},{d:35,p:465},{d:28,p:471},{d:21,p:458},{d:14,p:452},{d:7,p:448},{d:0,p:445}
    ] },
  { id: "300", name: "Upper Bowl", emoji: "💎", currentLow: 342, listings: 287, change7d: -8.4, color: "#06B6D4",
    history: [
      {d:365,p:465},{d:330,p:451},{d:300,p:442},{d:270,p:432},{d:240,p:422},{d:210,p:415},{d:180,p:410},{d:150,p:405},
      {d:120,p:402},{d:90,p:398},{d:75,p:396},{d:60,p:395},{d:50,p:381},{d:42,p:370},{d:35,p:362},{d:28,p:368},{d:21,p:358},{d:14,p:349},{d:7,p:345},{d:0,p:342}
    ] },
];

const COMPS = [
  { name: "UFC 324", subtitle: "Jan '26 · LV", color: "#A78BFA",
    data: [
      {d:365,p:452},{d:330,p:445},{d:300,p:438},{d:270,p:430},{d:240,p:422},{d:210,p:415},{d:180,p:408},{d:150,p:402},
      {d:120,p:395},{d:90,p:388},{d:75,p:382},{d:60,p:378},{d:50,p:365},{d:42,p:352},{d:35,p:341},{d:28,p:328},{d:21,p:314},{d:14,p:298},{d:7,p:272},{d:0,p:258}
    ] },
  { name: "UFC 300", subtitle: "Apr '24 · LV", color: "#F472B6",
    data: [
      {d:365,p:448},{d:330,p:438},{d:300,p:425},{d:270,p:412},{d:240,p:402},{d:210,p:395},{d:180,p:388},{d:150,p:380},
      {d:120,p:375},{d:90,p:371},{d:75,p:368},{d:60,p:362},{d:50,p:348},{d:42,p:335},{d:325,p:312},{d:28,p:312},{d:21,p:298},{d:14,p:275},{d:7,p:241},{d:0,p:218}
    ] },
];

// Venue layout templates per category - defines section names and price multipliers
const VENUE_TEMPLATES: any = {
  UFC: {
    type: "arena",
    sections: [
      { id: "100", name: "Lower Bowl", emoji: "🔥", multiplier: 2.0, color: "#F97316", description: "Closest to the octagon. Best view of every strike.", view: "Cage-side angle, eye level with the action." },
      { id: "200", name: "Club Level", emoji: "⭐", multiplier: 1.3, color: "#8B5CF6", description: "Mid-tier with premium amenities. Great elevated angle.", view: "Elevated 3/4 view, see the whole canvas." },
      { id: "300", name: "Upper Bowl", emoji: "💎", multiplier: 1.0, color: "#06B6D4", description: "Top deck, best value. Watch from above with full arena energy.", view: "Bird's-eye view of the entire arena." },
    ],
    comps: [
      { name: "UFC 324", subtitle: "Jan '26 · same venue", color: "#A78BFA", priceRatio: 0.92 },
      { name: "UFC 300", subtitle: "Apr '24 · same venue", color: "#F472B6", priceRatio: 0.78 },
    ],
  },
  NBA: {
    type: "arena",
    sections: [
      { id: "courtside", name: "Courtside", emoji: "🏀", multiplier: 4.5, color: "#F97316", description: "On the floor with the players. The ultimate view.", view: "Floor-level, players walking right past you." },
      { id: "lower", name: "Lower Bowl", emoji: "🔥", multiplier: 1.8, color: "#EC4899", description: "First level seating. Close to the action with great sight lines.", view: "Close to the court, full game visibility." },
      { id: "upper", name: "Upper Bowl", emoji: "💎", multiplier: 1.0, color: "#06B6D4", description: "Top deck. Best value, full game in view.", view: "Elevated panoramic view of the court." },
    ],
    comps: [
      { name: "Last home game", subtitle: "this series", color: "#A78BFA", priceRatio: 0.88 },
      { name: "Last yr same round", subtitle: "playoffs '25", color: "#F472B6", priceRatio: 0.72 },
    ],
  },
  NHL: {
    type: "arena",
    sections: [
      { id: "lower", name: "Lower Bowl", emoji: "🥅", multiplier: 1.9, color: "#F97316", description: "First level glass-side seats. Hear the impact.", view: "Glass-level, follow the puck up close." },
      { id: "club", name: "Club Level", emoji: "⭐", multiplier: 1.4, color: "#8B5CF6", description: "Premium mid-level with amenities.", view: "Elevated, full ice surface visible." },
      { id: "upper", name: "Upper Bowl", emoji: "💎", multiplier: 1.0, color: "#06B6D4", description: "Top deck. Best value with the full arena view.", view: "High overhead, full ice and play visibility." },
    ],
    comps: [
      { name: "Last home playoff", subtitle: "this series", color: "#A78BFA", priceRatio: 0.85 },
      { name: "Last yr same round", subtitle: "playoffs '25", color: "#F472B6", priceRatio: 0.70 },
    ],
  },
  NFL: {
    type: "stadium",
    sections: [
      { id: "lower", name: "Lower Bowl", emoji: "🏈", multiplier: 1.8, color: "#F97316", description: "Field-level seats. The full game-day experience.", view: "Eye-level with the field. Feel every play." },
      { id: "club", name: "Club Level", emoji: "⭐", multiplier: 1.3, color: "#8B5CF6", description: "Premium amenities, elevated view of the field.", view: "Elevated mid-stadium, perfect angle." },
      { id: "upper", name: "Upper Deck", emoji: "💎", multiplier: 1.0, color: "#06B6D4", description: "Top deck, best value. Full stadium energy.", view: "Top-down panoramic view of the field." },
    ],
    comps: [
      { name: "Last home game", subtitle: "this season", color: "#A78BFA", priceRatio: 0.90 },
      { name: "Same matchup '25", subtitle: "regular season", color: "#F472B6", priceRatio: 0.75 },
    ],
  },
  F1: {
    type: "track",
    sections: [
      { id: "paddock", name: "Paddock Club", emoji: "🏆", multiplier: 3.5, color: "#F97316", description: "Ultra-premium hospitality. Pit lane access.", view: "Trackside with pit-lane and paddock access." },
      { id: "grandstand", name: "Main Grandstand", emoji: "🏎️", multiplier: 1.6, color: "#8B5CF6", description: "Start/finish straight. See every lap.", view: "Front-row view of the grid and finish line." },
      { id: "general", name: "General Admission", emoji: "🎫", multiplier: 1.0, color: "#06B6D4", description: "Roam the circuit. Catch the action from multiple angles.", view: "Multiple track viewpoints throughout the circuit." },
    ],
    comps: [
      { name: "Last yr same race", subtitle: "season '25", color: "#A78BFA", priceRatio: 0.85 },
      { name: "Comparable GP", subtitle: "this season", color: "#F472B6", priceRatio: 0.95 },
    ],
  },
  Concert: {
    type: "concert",
    sections: [
      { id: "floor", name: "Floor / Pit", emoji: "🎤", multiplier: 1.7, color: "#F97316", description: "Standing or front-row seats. Closest to the stage.", view: "Right at the stage. Feel the bass." },
      { id: "lower", name: "Lower Bowl", emoji: "🔥", multiplier: 1.3, color: "#8B5CF6", description: "Reserved seating, great sight lines.", view: "Close-up view with full stage visibility." },
      { id: "upper", name: "Upper Bowl", emoji: "💎", multiplier: 1.0, color: "#06B6D4", description: "Best value. Full stage and crowd energy.", view: "Elevated view of the stage and full crowd." },
    ],
    comps: [
      { name: "Same tour, prev show", subtitle: "this tour", color: "#A78BFA", priceRatio: 0.88 },
      { name: "Last tour", subtitle: "previous run", color: "#F472B6", priceRatio: 0.72 },
    ],
  },
};

// Generate price history for a section based on its current price and trend
function generateHistory(currentPrice: number, trend: number): Array<{ d: number; p: number }> {
  const checkpoints = [365, 330, 300, 270, 240, 210, 180, 150, 120, 90, 75, 60, 50, 42, 35, 28, 21, 14, 7, 0];
  // Earlier prices were higher (assuming downward trend) — work backwards from current
  const startPrice = currentPrice / (1 + trend / 100 * 3); // approx 3x the recent trend over a year
  return checkpoints.map((d, i) => {
    const progress = 1 - d / 365; // 0 at start, 1 at now
    const basePrice = startPrice + (currentPrice - startPrice) * progress;
    // Add some realistic wiggle
    const wiggle = Math.sin(d * 0.3) * (currentPrice * 0.04);
    return { d, p: Math.round(basePrice + wiggle) };
  });
}

// Generate the SECTIONS data for a given event
export function getSectionsForEvent(event: any) {
  const template = VENUE_TEMPLATES[event.cat] || VENUE_TEMPLATES.Concert;
  return template.sections.map((s: any) => {
    const currentLow = Math.round(event.lowPrice * s.multiplier);
    return {
      ...s,
      currentLow,
      listings: Math.round(50 + Math.random() * 250),
      change7d: event.change + (Math.random() - 0.5) * 6,
      history: generateHistory(currentLow, event.change),
    };
  });
}

// Generate COMPS for a given event
export function getCompsForEvent(event: any) {
  const template = VENUE_TEMPLATES[event.cat] || VENUE_TEMPLATES.Concert;
  // Use the upper-bowl-equivalent (last/cheapest section) as the reference price
  const referencePrice = event.lowPrice;
  return template.comps.map((c: any) => {
    const compEndPrice = Math.round(referencePrice * c.priceRatio);
    const data = generateHistory(compEndPrice, c.priceRatio < 0.85 ? -15 : -5);
    return { ...c, data };
  });
}

const TIME_RANGES = [
  { id: "30d", label: "30D", days: 30 },
  { id: "60d", label: "60D", days: 60 },
  { id: "90d", label: "90D", days: 90 },
  { id: "6m", label: "6M", days: 180 },
  { id: "1y", label: "1Y", days: 365 },
];

const PLATFORMS = [
  { name: "StubHub", logo: "SH", color: "#DB0000", price: 342, fees: 78 },
  { name: "Ticketmaster", logo: "TM", color: "#026CDF", price: 355, fees: 64 },
  { name: "SeatGeek", logo: "SG", color: "#FF5B49", price: 349, fees: 58 },
  { name: "Vivid Seats", logo: "VS", color: "#F5A623", price: 361, fees: 82 },
];

const INITIAL_ALERTS = [
  { id: 1, event: "UFC 328", emoji: "🥊", section: "Upper Bowl", target: 275, current: 342, status: "watching", created: "2d ago" },
  { id: 2, event: "Bruno Mars", emoji: "🕺", section: "Field GA", target: 130, current: 178, status: "watching", created: "4h ago" },
  { id: 3, event: "ECF Game 1", emoji: "🏀", section: "Balcony 311", target: 380, current: 362, status: "triggered", created: "1h ago" },
  { id: 4, event: "F1 Miami GP", emoji: "🏎️", section: "Turn 17 Grandstand", target: 420, current: 485, status: "watching", created: "1d ago" },
];

// ─────────────────────────────────────────────────────────────────────────────
// FLOORED — SLEEK DARK THEME
// Deep near-black with subtle warm undertone, electric cyan as primary accent,
// soft violet for secondary, sparing use of color elsewhere.
// ─────────────────────────────────────────────────────────────────────────────

const t = {
  bg: "#0B0D10",              // near-black with a hint of blue-green warmth
  bgElev: "#111418",          // elevated surface
  surface: "#16191E",         // cards
  surfaceHi: "#1C2027",       // hover/active
  border: "#23272E",
  borderHi: "#2E333C",
  text: "#F8FAFC",
  textDim: "#9CA3AF",
  textMuted: "#6B7280",
  accent: "#22D3EE",           // cyan — primary
  accentDeep: "#0891B2",
  violet: "#A78BFA",           // secondary
  lime: "#BEF264",             // "Floored" wordmark dot
  danger: "#F87171",
  success: "#34D399",
  warn: "#FBBF24",
};

const display = '"Space Grotesk", "Inter", system-ui, sans-serif';
const sans = '"Inter", system-ui, sans-serif';
const mono = '"JetBrains Mono", ui-monospace, monospace';

// ─────────────────────────────────────────────────────────────────────────────
// SHARED COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

const Delta = ({ value, size = "sm" }: { value: number; size?: "sm" | "lg" }) => {
  const isUp = value > 0;
  const bg = isUp ? "rgba(248, 113, 113, 0.12)" : "rgba(52, 211, 153, 0.12)";
  const color = isUp ? t.danger : t.success;
  const Icon = isUp ? TrendingUp : TrendingDown;
  const fs = size === "lg" ? 12 : 10;
  const pad = size === "lg" ? "3px 8px" : "2px 6px";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 3, padding: pad,
      background: bg, color, borderRadius: 6,
      fontFamily: mono, fontSize: fs, fontWeight: 600,
      fontVariantNumeric: "tabular-nums",
    }}>
      <Icon size={fs + 1} strokeWidth={2.5} />
      {Math.abs(value).toFixed(1)}%
    </span>
  );
};

const Chip = ({ children, color = t.accent, bg, filled }: any) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    padding: "3px 9px",
    background: bg || (filled ? color : `${color}18`),
    color: filled ? t.bg : color,
    borderRadius: 6, fontFamily: sans, fontSize: 10, fontWeight: 700,
    letterSpacing: "0.04em", textTransform: "uppercase",
  }}>{children}</span>
);

const Logo = ({ size = 22 }: { size?: number }) => (
  <div style={{ fontFamily: display, fontSize: size, fontWeight: 700, color: t.text, letterSpacing: "-0.04em", display: "inline-flex", alignItems: "baseline" }}>
    floored<span style={{ color: t.lime, fontSize: size * 1.1, lineHeight: 1, marginLeft: -2 }}>.</span>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// HOME SCREEN
// ─────────────────────────────────────────────────────────────────────────────

const HomeScreen = ({ onSelectEvent, onOpenCity, city, heroDismissed, onDismissHero }: any) => {
  const cityObj = CITIES.find(c => c.id === city);
  const [activeCat, setActiveCat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Smart score: closer events + bigger price drops + hot heat = higher score
  const scoreEvent = (e: any) => {
    let score = 0;
    // Recency: events happening sooner score much higher (max ~100 for events 0d out, drops to ~20 for 100d+)
    score += Math.max(0, 100 - e.daysOut * 0.8);
    // Heat: hot events get a big boost
    if (e.heat === "hot") score += 50;
    else if (e.heat === "warm") score += 15;
    // Price drops are exciting (negative change = price dropped = good for buyers)
    if (e.change < -10) score += 40;
    else if (e.change < -5) score += 20;
    else if (e.change < 0) score += 10;
    // Big price increases also signal high demand / interest
    if (e.change > 15) score += 25;
    return score;
  };

  let baseFiltered = city === "all" ? EVENTS : EVENTS.filter(e => e.cityId === city);
  if (activeCat !== "All") baseFiltered = baseFiltered.filter(e => e.cat === activeCat);
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    baseFiltered = baseFiltered.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.venue.toLowerCase().includes(q) ||
      e.city.toLowerCase().includes(q) ||
      e.cat.toLowerCase().includes(q)
    );
  }
  // Sort by smart score, descending
  const filtered = [...baseFiltered].sort((a, b) => scoreEvent(b) - scoreEvent(a));
  const hotEvents = filtered.filter(e => e.heat === "hot");

  const categories = [
    { label: "All", emoji: "✨" },
    { label: "UFC", emoji: "🥊" },
    { label: "NBA", emoji: "🏀" },
    { label: "NHL", emoji: "🏒" },
    { label: "F1", emoji: "🏎️" },
    { label: "NFL", emoji: "🏈" },
    { label: "Concert", emoji: "🎤" },
  ];

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Collapsible header */}
      {heroDismissed ? (
        <div style={{
          padding: "14px 20px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          borderBottom: `1px solid ${t.border}`,
        }}>
          <Logo size={20} />
          <button style={{
            all: "unset", cursor: "pointer", width: 34, height: 34,
            background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10,
            display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
          }}>
            <Bell size={14} color={t.textDim} />
            <div style={{ position: "absolute", top: 8, right: 9, width: 5, height: 5, borderRadius: "50%", background: t.accent }} />
          </button>
        </div>
      ) : (
        <div style={{
          padding: "18px 20px 24px", position: "relative",
          background: "radial-gradient(circle at 100% 0%, rgba(34,211,238,0.08) 0%, transparent 60%), radial-gradient(circle at 0% 100%, rgba(167,139,250,0.06) 0%, transparent 60%)",
          borderBottom: `1px solid ${t.border}`,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <Logo />
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{
                all: "unset", cursor: "pointer", width: 34, height: 34,
                background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10,
                display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
              }}>
                <Bell size={14} color={t.textDim} />
                <div style={{ position: "absolute", top: 8, right: 9, width: 5, height: 5, borderRadius: "50%", background: t.accent }} />
              </button>
              <button onClick={onDismissHero} style={{
                all: "unset", cursor: "pointer", width: 34, height: 34,
                background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <X size={14} color={t.textDim} strokeWidth={2} />
              </button>
            </div>
          </div>
          <h1 style={{
            fontFamily: display, fontSize: 36, fontWeight: 700, color: t.text,
            margin: "0 0 6px", letterSpacing: "-0.04em", lineHeight: 0.95,
          }}>
            Never<br />
            <span style={{ color: t.accent }}>overpay</span> again.
          </h1>
          <div style={{ fontFamily: sans, fontSize: 12, color: t.textDim, fontWeight: 500, marginTop: 6 }}>
            Tracking <span style={{ color: t.text, fontWeight: 600 }}>{filtered.length}</span> events · <span style={{ color: t.warn, fontWeight: 600 }}>{hotEvents.length}</span> hot right now
          </div>
        </div>
      )}

      {/* City + Search */}
      <div style={{ padding: "16px 20px 0" }}>
        <button onClick={onOpenCity} style={{
          all: "unset", cursor: "pointer", width: "100%", boxSizing: "border-box",
          padding: "12px 14px", background: t.surface,
          border: `1px solid ${t.border}`, borderRadius: 12,
          display: "flex", alignItems: "center", gap: 12, marginBottom: 10,
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: t.surfaceHi, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
          }}>
            {cityObj.flag}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Market
            </div>
            <div style={{ fontFamily: display, fontSize: 14, color: t.text, fontWeight: 600, letterSpacing: "-0.01em", marginTop: 1 }}>
              {cityObj.label}
            </div>
          </div>
          <ChevronDown size={15} color={t.textDim} />
        </button>

        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "11px 14px", background: t.surface,
          border: `1px solid ${searchQuery ? t.accent : t.border}`, borderRadius: 12,
          transition: "border-color 0.15s",
        }}>
          <Search size={14} color={searchQuery ? t.accent : t.textMuted} />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search artists, teams, venues…"
            style={{
              all: "unset", flex: 1,
              color: t.text, fontSize: 13, fontFamily: sans, fontWeight: 500,
            }}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} style={{
              all: "unset", cursor: "pointer", display: "flex", alignItems: "center",
            }}>
              <X size={13} color={t.textMuted} />
            </button>
          )}
        </div>
      </div>

      {/* Category filters */}
      <div style={{ padding: "16px 20px 0", display: "flex", gap: 6, overflowX: "auto", scrollbarWidth: "none" }}>
        {categories.map(c => {
          const active = activeCat === c.label;
          return (
            <button key={c.label} onClick={() => setActiveCat(c.label)} style={{
              all: "unset", cursor: "pointer",
              padding: "7px 12px", borderRadius: 999,
              background: active ? t.text : t.surface,
              border: `1px solid ${active ? t.text : t.border}`,
              color: active ? t.bg : t.textDim,
              fontFamily: sans, fontSize: 11, fontWeight: 700,
              display: "inline-flex", alignItems: "center", gap: 5, flexShrink: 0,
            }}>
              <span style={{ fontSize: 11 }}>{c.emoji}</span> {c.label}
            </button>
          );
        })}
      </div>

      {/* Trending carousel */}
      {hotEvents.length > 0 && (
        <div style={{ paddingTop: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "0 20px", marginBottom: 12 }}>
            <Flame size={15} color={t.warn} fill={t.warn} />
            <div style={{ fontFamily: display, fontSize: 15, color: t.text, fontWeight: 600, letterSpacing: "-0.02em" }}>
              Trending
            </div>
            <div style={{ fontFamily: mono, fontSize: 10, color: t.textMuted, letterSpacing: "0.08em" }}>
              {hotEvents.length} EVENTS
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, overflowX: "auto", padding: "0 20px 4px", scrollbarWidth: "none" }}>
            {hotEvents.slice(0, 8).map(e => (
              <button key={e.id} onClick={() => onSelectEvent(e.id)} style={{
                all: "unset", cursor: "pointer", flexShrink: 0,
                width: 180, background: t.surface, borderRadius: 14,
                padding: "14px", position: "relative", overflow: "hidden",
                border: `1px solid ${t.border}`,
              }}>
                <div style={{ position: "absolute", top: -10, right: -10, fontSize: 60, opacity: 0.08 }}>
                  {e.emoji}
                </div>
                <div style={{ position: "relative" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 42 }}>
                    <Chip color={t.accent}>● {e.cat}</Chip>
                    <span style={{ fontFamily: mono, fontSize: 10, color: t.textDim, letterSpacing: "0.05em", fontWeight: 600 }}>
                      {e.daysOut}D
                    </span>
                  </div>
                  <div style={{ fontFamily: display, fontSize: 14, fontWeight: 600, color: t.text, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 2, height: 34, overflow: "hidden" }}>
                    {e.title}
                  </div>
                  <div style={{ fontFamily: sans, fontSize: 10, color: t.textMuted, marginBottom: 10, fontWeight: 500 }}>
                    {e.city} · {e.date}
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: display, fontSize: 20, color: t.text, fontWeight: 700, letterSpacing: "-0.03em" }}>
                      ${e.lowPrice}
                    </span>
                    <Delta value={e.change} />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* All events list */}
      <div style={{ padding: "22px 20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontFamily: display, fontSize: 15, color: t.text, fontWeight: 600, letterSpacing: "-0.02em" }}>
            Watchlist
          </div>
          <span style={{ fontFamily: mono, fontSize: 10, color: t.textMuted, letterSpacing: "0.08em" }}>
            {filtered.length} EVENTS · SORT ↓
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.map(e => (
            <button key={e.id} onClick={() => onSelectEvent(e.id)} style={{
              all: "unset", cursor: "pointer",
              background: t.surface,
              border: `1px solid ${t.border}`,
              borderRadius: 12, padding: "12px",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{
                width: 46, height: 46, borderRadius: 11, background: t.surfaceHi,
                border: `1px solid ${t.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, flexShrink: 0,
              }}>
                {e.emoji}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                  <span style={{ fontFamily: mono, fontSize: 9, color: t.accent, fontWeight: 700, letterSpacing: "0.1em" }}>
                    {e.cat.toUpperCase()}
                  </span>
                  <span style={{ fontFamily: mono, fontSize: 9, color: t.textMuted }}>·</span>
                  <span style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, fontWeight: 500 }}>
                    {e.daysOut}D OUT
                  </span>
                  {e.heat === "hot" && <div style={{ marginLeft: "auto", width: 5, height: 5, borderRadius: "50%", background: t.warn }} />}
                </div>
                <div style={{ fontFamily: display, fontSize: 14, color: t.text, fontWeight: 600, letterSpacing: "-0.02em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {e.title}
                </div>
                <div style={{ fontFamily: sans, fontSize: 11, color: t.textDim, marginTop: 1, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {e.venue} · {e.city} · {e.date}
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontFamily: display, fontSize: 17, color: t.text, fontWeight: 700, letterSpacing: "-0.03em" }}>
                  ${e.lowPrice}
                </div>
                <div style={{ marginTop: 3 }}>
                  <Delta value={e.change} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// CITY PICKER
// ─────────────────────────────────────────────────────────────────────────────

const CityPicker = ({ city, onSelect, onClose }: any) => (
  <div style={{ padding: "0 20px", height: "100%" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0" }}>
      <div style={{ fontFamily: display, fontSize: 22, color: t.text, fontWeight: 700, letterSpacing: "-0.03em" }}>
        Pick a city
      </div>
      <button onClick={onClose} style={{
        all: "unset", cursor: "pointer", width: 32, height: 32,
        background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <X size={15} color={t.textDim} />
      </button>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {CITIES.map(c => (
        <button key={c.id} onClick={() => onSelect(c.id)} style={{
          all: "unset", cursor: "pointer", display: "flex", alignItems: "center", gap: 12,
          padding: "12px 14px",
          background: c.id === city ? `${t.accent}10` : t.surface,
          border: `1px solid ${c.id === city ? t.accent : t.border}`,
          borderRadius: 10,
        }}>
          <div style={{ fontSize: 20 }}>{c.flag}</div>
          <span style={{ flex: 1, fontFamily: display, fontSize: 14, color: t.text, fontWeight: 500, letterSpacing: "-0.01em" }}>
            {c.label}
          </span>
          {c.id === city && (
            <div style={{ width: 20, height: 20, borderRadius: "50%", background: t.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Check size={11} color={t.bg} strokeWidth={3} />
            </div>
          )}
        </button>
      ))}
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// EVENT DETAIL
// ─────────────────────────────────────────────────────────────────────────────

const EventDetail = ({ event, onBack, onCreateAlert }: any) => {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [showComps, setShowComps] = useState(true);
  const [timeRange, setTimeRange] = useState("60d");
  const [showSeatView, setShowSeatView] = useState(false);
  const [drilldownPlatform, setDrilldownPlatform] = useState<any>(null);

  const sectionsForEvent = useMemo(() => getSectionsForEvent(event), [event]);
  const compsForEvent = useMemo(() => getCompsForEvent(event), [event]);

  // Default to last (cheapest) section when event changes
  useEffect(() => {
    setSelectedSection(sectionsForEvent[sectionsForEvent.length - 1].id);
  }, [event.id]);

  const section = sectionsForEvent.find((s: any) => s.id === selectedSection) || sectionsForEvent[sectionsForEvent.length - 1];
  const rangeDays = TIME_RANGES.find(r => r.id === timeRange)!.days;

  // Per-platform pricing: platforms have a small premium/discount vs. the section's lowest
  const eventPlatforms = useMemo(() => {
    const base = section.currentLow;
    return [
      { name: "StubHub", logo: "SH", color: "#DB0000", price: base, fees: Math.round(base * 0.22) },
      { name: "Ticketmaster", logo: "TM", color: "#026CDF", price: Math.round(base * 1.04), fees: Math.round(base * 0.18) },
      { name: "SeatGeek", logo: "SG", color: "#FF5B49", price: Math.round(base * 1.02), fees: Math.round(base * 0.17) },
      { name: "Vivid Seats", logo: "VS", color: "#F5A623", price: Math.round(base * 1.06), fees: Math.round(base * 0.24) },
    ];
  }, [section]);

  const interpolate = (points: any[], daysOut: number) => {
    const sorted = [...points].sort((a, b) => a.d - b.d);
    const exact = sorted.find(p => p.d === daysOut);
    if (exact) return exact.p;
    const before = [...sorted].reverse().find(p => p.d < daysOut);
    const after = sorted.find(p => p.d > daysOut);
    if (!before) return after?.p;
    if (!after) return before?.p;
    const ratio = (daysOut - before.d) / (after.d - before.d);
    return Math.round(before.p + (after.p - before.p) * ratio);
  };

  const chartData = useMemo(() => {
    const data = [];
    const step = rangeDays > 180 ? 7 : rangeDays > 60 ? 3 : 1;
    for (let d = rangeDays; d >= 0; d -= step) {
      const row: any = { daysOut: d };
      const currentMax = Math.max(...section.history.map((p: any) => p.d));
      if (d <= currentMax) row.current = interpolate(section.history, d);
      compsForEvent.forEach((c: any, i: number) => {
        const compMax = Math.max(...c.data.map((p: any) => p.d));
        if (d <= compMax) row[`c${i}`] = interpolate(c.data, d);
      });
      data.push(row);
    }
    return data;
  }, [selectedSection, timeRange, event.id]);

  const recommendation = useMemo(() => {
    const compAvg = compsForEvent.reduce((s: number, c: any) => s + c.data.find((p: any) => p.d === 0).p, 0) / compsForEvent.length;
    const delta = ((section.currentLow - compAvg) / compAvg) * 100;
    if (delta < -5) return { emoji: "🎯", verdict: "Strong buy", detail: `${Math.abs(delta).toFixed(0)}% below comparable events`, color: t.success };
    if (delta < 5) return { emoji: "✓", verdict: "Fair price", detail: "In line with comparable events", color: t.accent };
    return { emoji: "⏳", verdict: "Consider waiting", detail: `${delta.toFixed(0)}% above comparable events`, color: t.warn };
  }, [section, event.id]);

  // Determine venue type for seat diagram
  const venueType = (VENUE_TEMPLATES as any)[event.cat]?.type || "arena";

  if (drilldownPlatform) {
    return <PlatformDeepDive event={event} platform={drilldownPlatform} sections={sectionsForEvent} platforms={eventPlatforms} onBack={() => setDrilldownPlatform(null)} />;
  }

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(180deg, ${t.bgElev} 0%, ${t.bg} 100%)`,
        padding: "14px 20px 20px", color: t.text,
        borderBottom: `1px solid ${t.border}`,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -50, right: -50, width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(248,113,113,0.15) 0%, transparent 70%)",
        }} />
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <button onClick={onBack} style={{
              all: "unset", cursor: "pointer", width: 34, height: 34,
              background: t.surface, border: `1px solid ${t.border}`,
              borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <ChevronLeft size={16} color={t.text} />
            </button>
            <button style={{
              all: "unset", cursor: "pointer", width: 34, height: 34,
              background: t.surface, border: `1px solid ${t.border}`,
              borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Star size={14} color={t.textDim} />
            </button>
          </div>
          <Chip color={t.accent}>{event.emoji} {event.cat.toUpperCase()}</Chip>
          <h1 style={{ fontFamily: display, fontSize: 26, fontWeight: 700, margin: "10px 0 3px", letterSpacing: "-0.035em", lineHeight: 1.05 }}>
            {event.title}
          </h1>
          <div style={{ fontFamily: sans, fontSize: 12, color: t.textDim, fontWeight: 500 }}>
            {event.venue} · {event.city}
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 16 }}>
            <div>
              <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.1em", fontWeight: 600, textTransform: "uppercase" }}>Date</div>
              <div style={{ fontFamily: display, fontSize: 14, color: t.text, fontWeight: 600, marginTop: 2, letterSpacing: "-0.01em" }}>{event.date}</div>
            </div>
            <div style={{ width: 1, background: t.border }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.1em", fontWeight: 600, textTransform: "uppercase" }}>Until</div>
              <div style={{ fontFamily: display, fontSize: 14, color: t.text, fontWeight: 600, marginTop: 2, letterSpacing: "-0.01em" }}>{event.daysOut}d</div>
            </div>
            <div style={{ width: 1, background: t.border }} />
            <div>
              <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.1em", fontWeight: 600, textTransform: "uppercase" }}>Listings</div>
              <div style={{ fontFamily: display, fontSize: 14, color: t.text, fontWeight: 600, marginTop: 2, letterSpacing: "-0.01em" }}>{section.listings}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Signal */}
      <div style={{ padding: "16px 20px 8px" }}>
        <div style={{
          padding: "13px 14px",
          background: `linear-gradient(90deg, ${recommendation.color}12 0%, transparent 100%)`,
          border: `1px solid ${recommendation.color}40`,
          borderRadius: 12,
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 9, flexShrink: 0,
            background: `${recommendation.color}22`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
          }}>
            {recommendation.emoji}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontFamily: display, fontSize: 14, color: recommendation.color, fontWeight: 700, letterSpacing: "-0.02em" }}>
                {recommendation.verdict}
              </span>
              <span style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.1em", fontWeight: 600, textTransform: "uppercase" }}>
                FLOORED SIGNAL
              </span>
            </div>
            <div style={{ fontFamily: sans, fontSize: 11, color: t.textDim, marginTop: 1, fontWeight: 500 }}>
              {recommendation.detail}
            </div>
          </div>
        </div>
      </div>

      {/* Venue diagram + section picker */}
      <div style={{ padding: "12px 20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.12em", fontWeight: 600, textTransform: "uppercase" }}>
            ─── Where you'll sit
          </div>
          <button onClick={() => setShowSeatView(!showSeatView)} style={{
            all: "unset", cursor: "pointer", padding: "5px 10px",
            background: showSeatView ? `${t.accent}15` : t.surface,
            border: `1px solid ${showSeatView ? `${t.accent}40` : t.border}`,
            borderRadius: 7, fontFamily: mono, fontSize: 9, fontWeight: 700,
            color: showSeatView ? t.accent : t.textDim, letterSpacing: "0.05em",
          }}>
            👁 VIEW FROM SEAT
          </button>
        </div>

        {/* Venue diagram */}
        <div style={{
          background: t.surface, border: `1px solid ${t.border}`,
          borderRadius: 14, padding: "16px 12px 12px",
        }}>
          <VenueDiagram type={venueType} sections={sectionsForEvent} selected={section.id} onSelect={(id: string) => setSelectedSection(id)} />

          {/* Selected section info */}
          <div style={{ padding: "12px", background: t.bgElev, borderRadius: 10, marginTop: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
              <div>
                <div style={{ fontFamily: display, fontSize: 14, color: t.text, fontWeight: 700, letterSpacing: "-0.02em" }}>
                  {section.emoji} {section.name}
                </div>
                <div style={{ fontFamily: sans, fontSize: 11, color: t.textDim, marginTop: 2, lineHeight: 1.4 }}>
                  {section.description}
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 10 }}>
                <div style={{ fontFamily: display, fontSize: 18, color: t.text, fontWeight: 700, letterSpacing: "-0.03em" }}>
                  ${section.currentLow}
                </div>
                <Delta value={section.change7d} />
              </div>
            </div>
            {showSeatView && (
              <div style={{ marginTop: 10, padding: "10px 12px", background: t.surfaceHi, border: `1px dashed ${t.borderHi}`, borderRadius: 8 }}>
                <div style={{ fontFamily: mono, fontSize: 9, color: t.accent, letterSpacing: "0.12em", fontWeight: 700, marginBottom: 4 }}>
                  👁 VIEW FROM YOUR SEAT
                </div>
                <div style={{ fontFamily: sans, fontSize: 12, color: t.text, fontStyle: "italic", lineHeight: 1.45 }}>
                  "{section.view}"
                </div>
              </div>
            )}
          </div>

          {/* Section pills as quick picker */}
          <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
            {sectionsForEvent.map((s: any) => {
              const active = section.id === s.id;
              return (
                <button key={s.id} onClick={() => setSelectedSection(s.id)} style={{
                  all: "unset", cursor: "pointer", flex: 1, padding: "8px 6px",
                  background: active ? t.bgElev : "transparent",
                  border: `1px solid ${active ? s.color : t.border}`,
                  borderRadius: 8, textAlign: "center",
                }}>
                  <div style={{ fontFamily: mono, fontSize: 9, color: active ? s.color : t.textDim, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                    {s.name}
                  </div>
                  <div style={{ fontFamily: display, fontSize: 13, color: t.text, fontWeight: 700, marginTop: 2, letterSpacing: "-0.02em" }}>
                    ${s.currentLow}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Chart card */}
      <div style={{ padding: "16px 20px 0" }}>
        <div style={{
          background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14,
          padding: "14px 12px",
        }}>
          <div style={{ padding: "0 4px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.1em", fontWeight: 600, textTransform: "uppercase" }}>
                {section.name} · Price history
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 4 }}>
                <span style={{ fontFamily: display, fontSize: 26, color: t.text, fontWeight: 700, letterSpacing: "-0.04em" }}>
                  ${section.currentLow}
                </span>
                <Delta value={section.change7d} size="lg" />
              </div>
            </div>
            <button onClick={() => setShowComps(!showComps)} style={{
              all: "unset", cursor: "pointer", padding: "6px 10px",
              background: showComps ? `${t.accent}15` : t.surfaceHi,
              border: `1px solid ${showComps ? `${t.accent}40` : t.border}`,
              borderRadius: 7,
              fontFamily: mono, fontSize: 10, fontWeight: 700,
              color: showComps ? t.accent : t.textDim, letterSpacing: "0.05em",
            }}>
              {showComps ? "✓ COMPS" : "+ COMPS"}
            </button>
          </div>

          {/* Time range */}
          <div style={{ display: "flex", gap: 2, padding: "0 4px 12px", background: t.surfaceHi, borderRadius: 8, margin: "0 4px 12px" }}>
            {TIME_RANGES.map(r => {
              const active = timeRange === r.id;
              return (
                <button key={r.id} onClick={() => setTimeRange(r.id)} style={{
                  all: "unset", cursor: "pointer", flex: 1, padding: "7px 0", textAlign: "center",
                  margin: "3px",
                  background: active ? t.text : "transparent",
                  borderRadius: 6,
                  fontFamily: mono, fontSize: 10, fontWeight: 700,
                  color: active ? t.bg : t.textDim, letterSpacing: "0.05em",
                }}>
                  {r.label}
                </button>
              );
            })}
          </div>

          <div style={{ height: 180, margin: "0 -4px" }}>
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="2 4" stroke={t.border} vertical={true} horizontal={true} />
                <XAxis dataKey="daysOut" reversed tick={{ fontFamily: mono, fontSize: 9, fill: t.textMuted, fontWeight: 500 }}
                  tickLine={false} axisLine={false}
                  ticks={rangeDays === 30 ? [30, 21, 14, 7, 0] : rangeDays === 60 ? [60, 42, 28, 14, 0] : rangeDays === 90 ? [90, 60, 30, 14, 0] : rangeDays === 180 ? [180, 120, 60, 30, 0] : [365, 270, 180, 90, 0]}
                  tickFormatter={v => v === 0 ? "Now" : v >= 30 ? `${Math.round(v / 30)}mo` : `${v}d`} />
                <YAxis tick={{ fontFamily: mono, fontSize: 9, fill: t.textMuted, fontWeight: 500 }} tickLine={false} axisLine={false}
                  tickFormatter={v => `$${v}`} width={42} />
                <Tooltip contentStyle={{ background: t.bgElev, border: `1px solid ${t.borderHi}`, borderRadius: 8, fontFamily: mono, fontSize: 11, fontWeight: 600 }}
                  labelStyle={{ color: t.textDim, fontSize: 10 }}
                  labelFormatter={v => v === 0 ? "Today" : `${v} days ago`} />
                {showComps && <Line type="monotone" dataKey="c0" stroke={compsForEvent[0].color} strokeWidth={1.5} strokeDasharray="4 4" dot={false} />}
                {showComps && <Line type="monotone" dataKey="c1" stroke={compsForEvent[1].color} strokeWidth={1.5} strokeDasharray="4 4" dot={false} />}
                <Line type="monotone" dataKey="current" stroke={section.color} strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          {showComps && (
            <div style={{ display: "flex", gap: 14, padding: "12px 4px 0", borderTop: `1px solid ${t.border}`, marginTop: 8, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 12, height: 2, background: section.color, borderRadius: 1 }} />
                <span style={{ fontFamily: mono, fontSize: 10, color: t.textDim, fontWeight: 600 }}>THIS</span>
              </div>
              {compsForEvent.map((c: any, i: number) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 12, borderTop: `1.5px dashed ${c.color}` }} />
                  <span style={{ fontFamily: mono, fontSize: 10, color: t.textDim, fontWeight: 600 }}>{c.name.toUpperCase()}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Platforms — now tappable */}
      <div style={{ padding: "22px 20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.12em", fontWeight: 600, textTransform: "uppercase" }}>
            ─── Platforms · tap for details
          </div>
        </div>
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
          {eventPlatforms.map((p: any, i: number) => {
            const total = p.price + p.fees;
            const isLow = p.price === Math.min(...eventPlatforms.map((x: any) => x.price));
            return (
              <button key={p.name} onClick={() => setDrilldownPlatform(p)} style={{
                all: "unset", cursor: "pointer", width: "100%", boxSizing: "border-box",
                display: "flex", alignItems: "center", gap: 12,
                padding: "12px 14px",
                borderBottom: i < eventPlatforms.length - 1 ? `1px solid ${t.border}` : "none",
                background: isLow ? `${t.accent}08` : "transparent",
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8, background: p.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: display, fontSize: 11, fontWeight: 700, color: "#fff",
                }}>
                  {p.logo}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontFamily: display, fontSize: 13, color: t.text, fontWeight: 600, letterSpacing: "-0.01em" }}>{p.name}</span>
                    {isLow && <Chip color={t.accent}>BEST</Chip>}
                  </div>
                  <div style={{ fontFamily: mono, fontSize: 10, color: t.textMuted, marginTop: 1, fontWeight: 500 }}>
                    ${p.price} + ${p.fees} fees
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ fontFamily: display, fontSize: 17, color: t.text, fontWeight: 700, letterSpacing: "-0.03em" }}>
                    ${total}
                  </div>
                  <ChevronLeft size={14} color={t.textDim} style={{ transform: "rotate(180deg)" }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: "22px 20px 0" }}>
        <button onClick={() => onCreateAlert(section)} style={{
          all: "unset", cursor: "pointer", width: "100%", boxSizing: "border-box",
          padding: "16px",
          background: `linear-gradient(135deg, ${t.accent} 0%, ${t.accentDeep} 100%)`,
          color: t.bg, borderRadius: 12, textAlign: "center",
          fontFamily: display, fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          boxShadow: `0 8px 24px ${t.accent}25`,
        }}>
          <Target size={16} strokeWidth={2.5} /> Set a price alert
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// VENUE DIAGRAM — SVG visualization of seating sections
// ─────────────────────────────────────────────────────────────────────────────

const VenueDiagram = ({ type, sections, selected, onSelect }: any) => {
  // Build concentric rings for arena, U-shape for stadium, oval for track, fan for concert
  const sectionColors = sections.reduce((acc: any, s: any) => { acc[s.id] = s.color; return acc; }, {});
  const isSelected = (id: string) => id === selected;

  if (type === "track") {
    // F1 track-style oval
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: "8px 0 12px" }}>
        <svg width="280" height="140" viewBox="0 0 280 140">
          <ellipse cx="140" cy="70" rx="125" ry="55" fill="none" stroke={t.border} strokeWidth="1" strokeDasharray="3 3" />
          <ellipse cx="140" cy="70" rx="95" ry="35" fill="none" stroke={t.borderHi} strokeWidth="1" />
          {/* Paddock — top */}
          <rect x="100" y="18" width="80" height="14" rx="3"
            fill={isSelected("paddock") ? sectionColors.paddock : t.surfaceHi}
            stroke={isSelected("paddock") ? sectionColors.paddock : t.border}
            strokeWidth={isSelected("paddock") ? 2 : 1}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect("paddock")} />
          <text x="140" y="28" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700"
            fill={isSelected("paddock") ? "#fff" : t.textDim}>PADDOCK</text>
          {/* Grandstand — bottom */}
          <rect x="80" y="108" width="120" height="16" rx="3"
            fill={isSelected("grandstand") ? sectionColors.grandstand : t.surfaceHi}
            stroke={isSelected("grandstand") ? sectionColors.grandstand : t.border}
            strokeWidth={isSelected("grandstand") ? 2 : 1}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect("grandstand")} />
          <text x="140" y="119" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700"
            fill={isSelected("grandstand") ? "#fff" : t.textDim}>GRANDSTAND</text>
          {/* GA — sides */}
          <rect x="8" y="55" width="50" height="30" rx="3"
            fill={isSelected("general") ? sectionColors.general : t.surfaceHi}
            stroke={isSelected("general") ? sectionColors.general : t.border}
            strokeWidth={isSelected("general") ? 2 : 1}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect("general")} />
          <text x="33" y="73" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700"
            fill={isSelected("general") ? "#fff" : t.textDim}>GA</text>
          <rect x="222" y="55" width="50" height="30" rx="3"
            fill={isSelected("general") ? sectionColors.general : t.surfaceHi}
            stroke={isSelected("general") ? sectionColors.general : t.border}
            strokeWidth={isSelected("general") ? 2 : 1}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect("general")} />
          <text x="247" y="73" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700"
            fill={isSelected("general") ? "#fff" : t.textDim}>GA</text>
        </svg>
      </div>
    );
  }

  if (type === "concert") {
    // Concert: stage at top, fan-shaped seating
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: "8px 0 12px" }}>
        <svg width="280" height="160" viewBox="0 0 280 160">
          {/* Stage */}
          <rect x="80" y="8" width="120" height="14" rx="2" fill={t.borderHi} />
          <text x="140" y="18" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700" fill={t.textDim}>STAGE</text>
          {/* Floor — closest section */}
          <path d={`M 90 28 L 190 28 L 215 70 L 65 70 Z`}
            fill={isSelected("floor") ? sectionColors.floor : t.surfaceHi}
            stroke={isSelected("floor") ? sectionColors.floor : t.border}
            strokeWidth={isSelected("floor") ? 2 : 1}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect("floor")} />
          <text x="140" y="55" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700"
            fill={isSelected("floor") ? "#fff" : t.textDim}>FLOOR / PIT</text>
          {/* Lower bowl */}
          <path d={`M 65 72 L 215 72 L 245 110 L 35 110 Z`}
            fill={isSelected("lower") ? sectionColors.lower : t.surfaceHi}
            stroke={isSelected("lower") ? sectionColors.lower : t.border}
            strokeWidth={isSelected("lower") ? 2 : 1}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect("lower")} />
          <text x="140" y="94" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700"
            fill={isSelected("lower") ? "#fff" : t.textDim}>LOWER</text>
          {/* Upper bowl */}
          <path d={`M 35 112 L 245 112 L 270 150 L 10 150 Z`}
            fill={isSelected("upper") ? sectionColors.upper : t.surfaceHi}
            stroke={isSelected("upper") ? sectionColors.upper : t.border}
            strokeWidth={isSelected("upper") ? 2 : 1}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect("upper")} />
          <text x="140" y="135" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700"
            fill={isSelected("upper") ? "#fff" : t.textDim}>UPPER</text>
        </svg>
      </div>
    );
  }

  if (type === "stadium") {
    // NFL stadium: rectangular field, tiered seating
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: "8px 0 12px" }}>
        <svg width="280" height="160" viewBox="0 0 280 160">
          {/* Field */}
          <rect x="100" y="60" width="80" height="40" rx="3" fill={t.bgElev} stroke={t.border} strokeWidth="1" />
          <line x1="140" y1="60" x2="140" y2="100" stroke={t.border} strokeWidth="0.5" />
          <text x="140" y="84" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700" fill={t.textMuted}>FIELD</text>
          {/* Lower bowl - inner ring */}
          <path d={`M 75 50 L 205 50 L 215 60 L 215 100 L 205 110 L 75 110 L 65 100 L 65 60 Z M 100 60 L 180 60 L 180 100 L 100 100 Z`}
            fillRule="evenodd"
            fill={isSelected("lower") ? sectionColors.lower : t.surfaceHi}
            stroke={isSelected("lower") ? sectionColors.lower : t.border}
            strokeWidth={isSelected("lower") ? 2 : 1}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect("lower")} />
          <text x="140" y="44" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700" fill={isSelected("lower") ? "#fff" : t.textDim}>LOWER</text>
          {/* Club */}
          <path d={`M 50 35 L 230 35 L 245 55 L 245 105 L 230 125 L 50 125 L 35 105 L 35 55 Z M 75 50 L 205 50 L 215 60 L 215 100 L 205 110 L 75 110 L 65 100 L 65 60 Z`}
            fillRule="evenodd"
            fill={isSelected("club") ? sectionColors.club : t.surfaceHi}
            stroke={isSelected("club") ? sectionColors.club : t.border}
            strokeWidth={isSelected("club") ? 2 : 1}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect("club")} />
          <text x="140" y="29" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700" fill={isSelected("club") ? "#fff" : t.textDim}>CLUB</text>
          {/* Upper deck */}
          <path d={`M 25 18 L 255 18 L 275 45 L 275 115 L 255 142 L 25 142 L 5 115 L 5 45 Z M 50 35 L 230 35 L 245 55 L 245 105 L 230 125 L 50 125 L 35 105 L 35 55 Z`}
            fillRule="evenodd"
            fill={isSelected("upper") ? sectionColors.upper : t.surfaceHi}
            stroke={isSelected("upper") ? sectionColors.upper : t.border}
            strokeWidth={isSelected("upper") ? 2 : 1}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect("upper")} />
          <text x="140" y="12" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700" fill={isSelected("upper") ? "#fff" : t.textDim}>UPPER</text>
        </svg>
      </div>
    );
  }

  // Default: arena (UFC, NBA, NHL)
  // For NBA we have courtside; for UFC/NHL we don't
  const hasCourtside = sections.some((s: any) => s.id === "courtside");
  const sectionIds = sections.map((s: any) => s.id);
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "8px 0 12px" }}>
      <svg width="260" height="180" viewBox="0 0 260 180">
        {/* Court/cage at center */}
        <ellipse cx="130" cy="90" rx="35" ry="20" fill={t.bgElev} stroke={t.border} strokeWidth="1" />
        <text x="130" y="94" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700" fill={t.textMuted}>
          {hasCourtside ? "COURT" : sectionIds[0] === "100" ? "OCTAGON" : "ICE"}
        </text>
        {/* Courtside (NBA only) */}
        {hasCourtside && (
          <>
            <ellipse cx="130" cy="90" rx="50" ry="32" fill="none" stroke={t.borderHi} strokeWidth="1" />
            <path d="M 80 90 A 50 32 0 0 1 180 90 A 50 32 0 0 1 80 90 Z M 95 90 A 35 20 0 0 1 165 90 A 35 20 0 0 1 95 90 Z"
              fillRule="evenodd"
              fill={isSelected("courtside") ? sectionColors.courtside : t.surfaceHi}
              stroke={isSelected("courtside") ? sectionColors.courtside : t.border}
              strokeWidth={isSelected("courtside") ? 2 : 1}
              style={{ cursor: "pointer" }}
              onClick={() => onSelect("courtside")} />
          </>
        )}
        {/* Lower / 100s ring */}
        {(() => {
          const id = hasCourtside ? "lower" : "100";
          if (!sectionIds.includes(id)) return null;
          const innerRx = hasCourtside ? 50 : 35;
          const innerRy = hasCourtside ? 32 : 20;
          return (
            <>
              <ellipse cx="130" cy="90" rx={innerRx + 25} ry={innerRy + 18} fill="none" stroke={t.borderHi} strokeWidth="1" />
              <path d={`M ${130 - innerRx - 25} 90 A ${innerRx + 25} ${innerRy + 18} 0 0 1 ${130 + innerRx + 25} 90 A ${innerRx + 25} ${innerRy + 18} 0 0 1 ${130 - innerRx - 25} 90 Z M ${130 - innerRx} 90 A ${innerRx} ${innerRy} 0 0 1 ${130 + innerRx} 90 A ${innerRx} ${innerRy} 0 0 1 ${130 - innerRx} 90 Z`}
                fillRule="evenodd"
                fill={isSelected(id) ? sectionColors[id] : t.surfaceHi}
                stroke={isSelected(id) ? sectionColors[id] : t.border}
                strokeWidth={isSelected(id) ? 2 : 1}
                style={{ cursor: "pointer" }}
                onClick={() => onSelect(id)} />
              <text x="130" y="50" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700" fill={isSelected(id) ? "#fff" : t.textDim}>
                {id === "100" ? "100s — LOWER" : "LOWER"}
              </text>
            </>
          );
        })()}
        {/* Club / 200s ring */}
        {(() => {
          const id = hasCourtside ? null : sectionIds.includes("200") ? "200" : sectionIds.includes("club") ? "club" : null;
          if (!id) return null;
          return (
            <>
              <ellipse cx="130" cy="90" rx="85" ry="58" fill="none" stroke={t.borderHi} strokeWidth="1" />
              <path d={`M 45 90 A 85 58 0 0 1 215 90 A 85 58 0 0 1 45 90 Z M 70 90 A 60 38 0 0 1 190 90 A 60 38 0 0 1 70 90 Z`}
                fillRule="evenodd"
                fill={isSelected(id) ? sectionColors[id] : t.surfaceHi}
                stroke={isSelected(id) ? sectionColors[id] : t.border}
                strokeWidth={isSelected(id) ? 2 : 1}
                style={{ cursor: "pointer" }}
                onClick={() => onSelect(id)} />
              <text x="130" y="28" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700" fill={isSelected(id) ? "#fff" : t.textDim}>
                {id === "200" ? "200s — CLUB" : "CLUB"}
              </text>
            </>
          );
        })()}
        {/* Upper / 300s ring */}
        {(() => {
          const id = sectionIds.includes("300") ? "300" : sectionIds.includes("upper") ? "upper" : null;
          if (!id) return null;
          return (
            <>
              <path d={`M 5 90 A 125 85 0 0 1 255 90 A 125 85 0 0 1 5 90 Z M 45 90 A 85 58 0 0 1 215 90 A 85 58 0 0 1 45 90 Z`}
                fillRule="evenodd"
                fill={isSelected(id) ? sectionColors[id] : t.surfaceHi}
                stroke={isSelected(id) ? sectionColors[id] : t.border}
                strokeWidth={isSelected(id) ? 2 : 1}
                style={{ cursor: "pointer" }}
                onClick={() => onSelect(id)} />
              <text x="130" y="14" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700" fill={isSelected(id) ? "#fff" : t.textDim}>
                {id === "300" ? "300s — UPPER" : "UPPER"}
              </text>
            </>
          );
        })()}
      </svg>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// PLATFORM DEEP DIVE
// ─────────────────────────────────────────────────────────────────────────────

const PlatformDeepDive = ({ event, platform, sections, platforms, onBack }: any) => {
  const [timeRange, setTimeRange] = useState("60d");
  const rangeDays = TIME_RANGES.find(r => r.id === timeRange)!.days;

  // Generate per-platform price history (this platform's price for the cheapest section over time)
  const platformHistory = useMemo(() => {
    const cheapestSection = sections[sections.length - 1];
    return cheapestSection.history.map((point: any) => ({
      d: point.d,
      p: Math.round(point.p * (platform.price / cheapestSection.currentLow)),
    }));
  }, [platform, sections]);

  // Day-by-day cheapest platform comparison
  const cheapestByDay = useMemo(() => {
    const data: any[] = [];
    const cheapestSection = sections[sections.length - 1];
    const step = rangeDays > 180 ? 7 : rangeDays > 60 ? 3 : 1;
    for (let d = rangeDays; d >= 0; d -= step) {
      const sectionPoint = cheapestSection.history.find((p: any) => p.d === d) ||
        cheapestSection.history.reduce((closest: any, p: any) =>
          Math.abs(p.d - d) < Math.abs(closest.d - d) ? p : closest, cheapestSection.history[0]);
      const row: any = { daysOut: d };
      platforms.forEach((pf: any) => {
        row[pf.name] = Math.round(sectionPoint.p * (pf.price / cheapestSection.currentLow));
      });
      data.push(row);
    }
    return data;
  }, [platforms, sections, rangeDays]);

  // Calculate this platform's avg savings/premium
  const avgSavings = useMemo(() => {
    const totalDiff = cheapestByDay.reduce((sum: number, row: any) => {
      const myPrice = row[platform.name];
      const minPrice = Math.min(...platforms.map((p: any) => row[p.name]));
      return sum + (myPrice - minPrice);
    }, 0);
    return Math.round(totalDiff / cheapestByDay.length);
  }, [cheapestByDay, platform, platforms]);

  // Days this platform was cheapest
  const cheapestCount = cheapestByDay.filter((row: any) => {
    const myPrice = row[platform.name];
    const minPrice = Math.min(...platforms.map((p: any) => row[p.name]));
    return myPrice === minPrice;
  }).length;

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: "14px 20px", borderBottom: `1px solid ${t.border}`, display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{
          all: "unset", cursor: "pointer", width: 34, height: 34,
          background: t.surface, border: `1px solid ${t.border}`,
          borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <ChevronLeft size={16} color={t.text} />
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8, background: platform.color,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: display, fontSize: 11, fontWeight: 700, color: "#fff",
          }}>
            {platform.logo}
          </div>
          <div>
            <div style={{ fontFamily: display, fontSize: 16, color: t.text, fontWeight: 700, letterSpacing: "-0.02em" }}>
              {platform.name}
            </div>
            <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.1em", fontWeight: 600, textTransform: "uppercase" }}>
              {event.title}
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ padding: "16px 20px 0" }}>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ flex: 1, padding: "12px 14px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 11 }}>
            <div style={{ fontFamily: mono, fontSize: 8, color: t.textMuted, letterSpacing: "0.12em", fontWeight: 600, textTransform: "uppercase" }}>
              Current low
            </div>
            <div style={{ fontFamily: display, fontSize: 18, color: t.text, fontWeight: 700, marginTop: 3, letterSpacing: "-0.03em" }}>
              ${platform.price}
            </div>
            <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, marginTop: 1 }}>
              + ${platform.fees} fees
            </div>
          </div>
          <div style={{ flex: 1, padding: "12px 14px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 11 }}>
            <div style={{ fontFamily: mono, fontSize: 8, color: t.textMuted, letterSpacing: "0.12em", fontWeight: 600, textTransform: "uppercase" }}>
              Cheapest
            </div>
            <div style={{ fontFamily: display, fontSize: 18, color: cheapestCount > cheapestByDay.length / 2 ? t.success : t.text, fontWeight: 700, marginTop: 3, letterSpacing: "-0.03em" }}>
              {cheapestCount}/{cheapestByDay.length}
            </div>
            <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, marginTop: 1 }}>
              days · this period
            </div>
          </div>
          <div style={{ flex: 1, padding: "12px 14px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 11 }}>
            <div style={{ fontFamily: mono, fontSize: 8, color: t.textMuted, letterSpacing: "0.12em", fontWeight: 600, textTransform: "uppercase" }}>
              Avg vs low
            </div>
            <div style={{ fontFamily: display, fontSize: 18, color: avgSavings <= 0 ? t.success : t.warn, fontWeight: 700, marginTop: 3, letterSpacing: "-0.03em" }}>
              {avgSavings <= 0 ? "" : "+"}${Math.abs(avgSavings)}
            </div>
            <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, marginTop: 1 }}>
              {avgSavings <= 0 ? "savings" : "premium"}
            </div>
          </div>
        </div>
      </div>

      {/* Time range */}
      <div style={{ padding: "14px 20px 8px" }}>
        <div style={{ display: "flex", gap: 2, padding: 0, background: t.surfaceHi, borderRadius: 8 }}>
          {TIME_RANGES.map(r => {
            const active = timeRange === r.id;
            return (
              <button key={r.id} onClick={() => setTimeRange(r.id)} style={{
                all: "unset", cursor: "pointer", flex: 1, padding: "8px 0", textAlign: "center",
                margin: "3px",
                background: active ? t.text : "transparent",
                borderRadius: 6,
                fontFamily: mono, fontSize: 10, fontWeight: 700,
                color: active ? t.bg : t.textDim, letterSpacing: "0.05em",
              }}>
                {r.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* All-platforms comparison chart */}
      <div style={{ padding: "0 20px" }}>
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: "14px 12px" }}>
          <div style={{ padding: "0 4px 12px" }}>
            <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.12em", fontWeight: 600, textTransform: "uppercase" }}>
              ─── All platforms · cheapest section
            </div>
            <div style={{ fontFamily: sans, fontSize: 11, color: t.textDim, marginTop: 3, fontWeight: 500 }}>
              {platform.name}'s line is bold. Tap legend to compare.
            </div>
          </div>
          <div style={{ height: 200, margin: "0 -4px" }}>
            <ResponsiveContainer>
              <LineChart data={cheapestByDay} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="2 4" stroke={t.border} />
                <XAxis dataKey="daysOut" reversed tick={{ fontFamily: mono, fontSize: 9, fill: t.textMuted, fontWeight: 500 }}
                  tickLine={false} axisLine={false}
                  ticks={rangeDays === 30 ? [30, 21, 14, 7, 0] : rangeDays === 60 ? [60, 42, 28, 14, 0] : rangeDays === 90 ? [90, 60, 30, 14, 0] : rangeDays === 180 ? [180, 120, 60, 30, 0] : [365, 270, 180, 90, 0]}
                  tickFormatter={v => v === 0 ? "Now" : v >= 30 ? `${Math.round(v / 30)}mo` : `${v}d`} />
                <YAxis tick={{ fontFamily: mono, fontSize: 9, fill: t.textMuted, fontWeight: 500 }} tickLine={false} axisLine={false}
                  tickFormatter={v => `$${v}`} width={42} />
                <Tooltip contentStyle={{ background: t.bgElev, border: `1px solid ${t.borderHi}`, borderRadius: 8, fontFamily: mono, fontSize: 11, fontWeight: 600 }}
                  labelStyle={{ color: t.textDim, fontSize: 10 }}
                  labelFormatter={v => v === 0 ? "Today" : `${v} days ago`} />
                {platforms.map((pf: any) => (
                  <Line
                    key={pf.name}
                    type="monotone"
                    dataKey={pf.name}
                    stroke={pf.color}
                    strokeWidth={pf.name === platform.name ? 3 : 1.2}
                    strokeOpacity={pf.name === platform.name ? 1 : 0.5}
                    dot={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
          {/* Platform legend */}
          <div style={{ display: "flex", gap: 12, padding: "12px 4px 0", borderTop: `1px solid ${t.border}`, marginTop: 8, flexWrap: "wrap" }}>
            {platforms.map((pf: any) => (
              <div key={pf.name} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 12, height: pf.name === platform.name ? 3 : 1.5, background: pf.color, borderRadius: 1 }} />
                <span style={{
                  fontFamily: mono, fontSize: 10,
                  color: pf.name === platform.name ? t.text : t.textDim,
                  fontWeight: pf.name === platform.name ? 700 : 500,
                  letterSpacing: "0.03em",
                }}>
                  {pf.name.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section breakdown on this platform */}
      <div style={{ padding: "20px 20px 0" }}>
        <div style={{ fontFamily: mono, fontSize: 9, color: t.textMuted, letterSpacing: "0.12em", fontWeight: 600, textTransform: "uppercase", marginBottom: 10 }}>
          ─── On {platform.name}, by section
        </div>
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
          {sections.map((s: any, i: number) => {
            const platformPrice = Math.round(s.currentLow * (platform.price / sections[sections.length - 1].currentLow));
            return (
              <div key={s.id} style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "12px 14px",
                borderBottom: i < sections.length - 1 ? `1px solid ${t.border}` : "none",
              }}>
                <div style={{ fontSize: 18 }}>{s.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: display, fontSize: 13, color: t.text, fontWeight: 600, letterSpacing: "-0.01em" }}>
                    {s.name}
                  </div>
                  <div style={{ fontFamily: mono, fontSize: 10, color: t.textMuted, marginTop: 1, fontWeight: 500 }}>
                    {s.listings} listings
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: display, fontSize: 16, color: t.text, fontWeight: 700, letterSpacing: "-0.03em" }}>
                    ${platformPrice}
                  </div>
                  <Delta value={s.change7d} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Insight card */}
      <div style={{ padding: "16px 20px 0" }}>
        <div style={{
          padding: "13px 14px",
          background: cheapestCount > cheapestByDay.length / 2 ? `${t.success}10` : `${t.warn}10`,
          border: `1px solid ${cheapestCount > cheapestByDay.length / 2 ? `${t.success}30` : `${t.warn}30`}`,
          borderRadius: 11,
        }}>
          <div style={{ fontFamily: mono, fontSize: 9, color: cheapestCount > cheapestByDay.length / 2 ? t.success : t.warn, letterSpacing: "0.12em", fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>
            💡 Floored insight
          </div>
          <div style={{ fontFamily: sans, fontSize: 12, color: t.text, lineHeight: 1.5 }}>
            {cheapestCount > cheapestByDay.length / 2
              ? `${platform.name} has been the cheapest option ${Math.round((cheapestCount / cheapestByDay.length) * 100)}% of the time over this period. Strong buy.`
              : `${platform.name} runs about $${Math.abs(avgSavings)} ${avgSavings > 0 ? "higher" : "lower"} on average. ${avgSavings > 0 ? "Check other platforms first." : "Often the best deal."}`
            }
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// LIMIT ORDER
// ─────────────────────────────────────────────────────────────────────────────

const LimitOrder = ({ event, section, onBack, onSubmit }: any) => {
  const [target, setTarget] = useState(Math.round(section.currentLow * 0.8));
  const discount = ((section.currentLow - target) / section.currentLow * 100).toFixed(1);
  const presets = [
    { label: "-10%", value: Math.round(section.currentLow * 0.9) },
    { label: "-20%", value: Math.round(section.currentLow * 0.8) },
    { label: "-30%", value: Math.round(section.currentLow * 0.7) },
  ];

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: "14px 20px", display: "flex", alignItems: "center", gap: 12, borderBottom: `1px solid ${t.border}` }}>
        <button onClick={onBack} style={{
          all: "unset", cursor: "pointer", width: 34, height: 34,
          background: t.surface, border: `1px solid ${t.border}`,
          borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <ChevronLeft size={16} color={t.text} />
        </button>
        <div style={{ fontFamily: display, fontSize: 16, color: t.text, fontWeight: 600, letterSpacing: "-0.02em" }}>
          New price alert
        </div>
      </div>

      <div style={{ padding: "18px 20px 0" }}>
        <div style={{
          padding: "13px 14px", background: t.surface,
          border: `1px solid ${t.border}`, borderRadius: 11, marginBottom: 20,
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <div style={{ width: 42, height: 42, borderRadius: 10, background: t.surfaceHi, border: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
            {event.emoji}
          </div>
          <div>
            <div style={{ fontFamily: display, fontSize: 13, color: t.text, fontWeight: 600, letterSpacing: "-0.01em" }}>
              {event.title}
            </div>
            <div style={{ fontFamily: mono, fontSize: 10, color: t.textMuted, marginTop: 2, letterSpacing: "0.03em" }}>
              {section.name.toUpperCase()} · LOW ${section.currentLow}
            </div>
          </div>
        </div>

        {/* Big price input */}
        <div style={{
          padding: "30px 20px",
          background: t.surface,
          border: `1px solid ${t.border}`,
          borderRadius: 16,
          textAlign: "center", position: "relative", overflow: "hidden", marginBottom: 12,
        }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(circle at 50% 0%, rgba(34,211,238,0.1) 0%, transparent 60%)",
            pointerEvents: "none",
          }} />
          <div style={{ position: "relative" }}>
            <div style={{ fontFamily: mono, fontSize: 10, color: t.textMuted, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600, marginBottom: 6 }}>
              Notify me at
            </div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 2 }}>
              <span style={{ fontFamily: display, fontSize: 26, color: t.textDim, fontWeight: 500 }}>$</span>
              <input type="number" value={target} onChange={e => setTarget(Number(e.target.value) || 0)}
                style={{ all: "unset", width: 160, textAlign: "center", fontFamily: display, fontSize: 56, color: t.accent, fontWeight: 700, letterSpacing: "-0.05em" }} />
            </div>
            <div style={{ fontFamily: mono, fontSize: 10, color: t.textDim, marginTop: 2, letterSpacing: "0.05em" }}>
              {discount > 0 ? `${discount}% BELOW CURRENT LOW` : "ABOVE CURRENT PRICE"}
            </div>
            <div style={{ marginTop: 22, padding: "0 10px" }}>
              <input type="range" min={Math.round(section.currentLow * 0.3)} max={section.currentLow} value={target}
                onChange={e => setTarget(Number(e.target.value))}
                style={{ width: "100%", accentColor: t.accent }} />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {presets.map(p => (
            <button key={p.label} onClick={() => setTarget(p.value)} style={{
              all: "unset", cursor: "pointer", flex: 1, padding: "10px 6px", textAlign: "center",
              background: target === p.value ? `${t.accent}15` : t.surface,
              border: `1px solid ${target === p.value ? t.accent : t.border}`,
              borderRadius: 10,
              fontFamily: mono, fontSize: 11, fontWeight: 700,
              color: target === p.value ? t.accent : t.textDim, letterSpacing: "0.05em",
            }}>
              <div>{p.label}</div>
              <div style={{ fontSize: 10, opacity: 0.7, marginTop: 2 }}>${p.value}</div>
            </button>
          ))}
        </div>

        <div style={{
          padding: "14px 16px", background: t.surface,
          border: `1px solid ${t.border}`, borderRadius: 11, marginBottom: 14,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ fontFamily: mono, fontSize: 10, color: t.textMuted, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>
              Hit probability
            </div>
            <Chip color={discount > 25 ? t.warn : discount > 10 ? t.accent : t.success}>
              {discount > 25 ? "LOW" : discount > 10 ? "MODERATE" : "HIGH"}
            </Chip>
          </div>
          <div style={{ height: 6, background: t.surfaceHi, borderRadius: 3, overflow: "hidden" }}>
            <div style={{
              width: `${Math.max(10, 100 - discount * 2.5)}%`, height: "100%",
              background: `linear-gradient(90deg, ${t.accent} 0%, ${t.violet} 100%)`, borderRadius: 3,
            }} />
          </div>
          <div style={{ fontFamily: sans, fontSize: 11, color: t.textDim, marginTop: 10, lineHeight: 1.55, fontWeight: 500 }}>
            Across 2 comparable {event.cat === "Concert" ? "shows" : event.cat + " events"}, <strong style={{ color: t.text }}>{section.name.toLowerCase()}</strong> tickets hit <strong style={{ color: t.accent }}>${target} or lower</strong> in <strong style={{ color: t.text }}>{discount > 25 ? "0 of 2" : discount > 10 ? "1 of 2" : "2 of 2"}</strong> prior pricing windows.
          </div>
        </div>

        <button onClick={() => onSubmit(target)} style={{
          all: "unset", cursor: "pointer", width: "100%", boxSizing: "border-box",
          padding: "16px",
          background: `linear-gradient(135deg, ${t.accent} 0%, ${t.accentDeep} 100%)`,
          color: t.bg, borderRadius: 12, textAlign: "center",
          fontFamily: display, fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          boxShadow: `0 8px 24px ${t.accent}25`,
        }}>
          <Zap size={15} strokeWidth={2.5} fill={t.bg} /> Activate alert
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ALERTS
// ─────────────────────────────────────────────────────────────────────────────

const Alerts = ({ alerts, bannerDismissed, onDismissBanner }: any) => {
  const triggered = alerts.filter(a => a.status === "triggered");

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: "18px 20px 4px" }}>
        <div style={{ fontFamily: mono, fontSize: 10, color: t.textMuted, letterSpacing: "0.12em", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>
          {alerts.length} ACTIVE · {triggered.length} TRIGGERED
        </div>
        <h1 style={{ fontFamily: display, fontSize: 28, color: t.text, fontWeight: 700, letterSpacing: "-0.04em", margin: 0 }}>
          Your alerts
        </h1>
      </div>

      {triggered.length > 0 && !bannerDismissed && (
        <div style={{ padding: "16px 20px 0" }}>
          <div style={{
            padding: "13px 14px",
            background: `linear-gradient(90deg, ${t.success}18 0%, ${t.success}08 100%)`,
            border: `1px solid ${t.success}40`,
            borderRadius: 12, color: t.text,
            display: "flex", alignItems: "center", gap: 12,
            position: "relative",
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: 9,
              background: `${t.success}22`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
              flexShrink: 0,
            }}>
              🎯
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: display, fontSize: 14, fontWeight: 700, color: t.success, letterSpacing: "-0.01em" }}>
                {triggered.length} alert{triggered.length > 1 ? 's' : ''} triggered
              </div>
              <div style={{ fontFamily: sans, fontSize: 11, color: t.textDim, marginTop: 1, fontWeight: 500 }}>
                Prices just hit your targets
              </div>
            </div>
            <button onClick={onDismissBanner} style={{
              all: "unset", cursor: "pointer", width: 26, height: 26,
              background: t.surface, border: `1px solid ${t.border}`, borderRadius: 7,
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <X size={12} color={t.textDim} strokeWidth={2} />
            </button>
          </div>
        </div>
      )}

      <div style={{ padding: "16px 20px 0" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {alerts.map(a => {
            const hit = a.status === "triggered";
            return (
              <div key={a.id} style={{
                background: t.surface,
                border: `1px solid ${hit ? t.success : t.border}`,
                borderRadius: 12, padding: "13px 14px",
                boxShadow: hit ? `0 0 0 3px ${t.success}15` : "none",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: t.surfaceHi, border: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                    {a.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: display, fontSize: 13, color: t.text, fontWeight: 600, letterSpacing: "-0.01em" }}>
                      {a.event}
                    </div>
                    <div style={{ fontFamily: mono, fontSize: 10, color: t.textMuted, marginTop: 2, letterSpacing: "0.03em" }}>
                      {a.section.toUpperCase()} · {a.created.toUpperCase()}
                    </div>
                  </div>
                  {hit ? <Chip color={t.success}>● HIT</Chip> : <Chip color={t.textDim} bg={t.surfaceHi}>WATCHING</Chip>}
                </div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
                  <div>
                    <div style={{ fontFamily: mono, fontSize: 8, color: t.textMuted, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                      Target
                    </div>
                    <div style={{ fontFamily: display, fontSize: 17, color: hit ? t.success : t.accent, fontWeight: 700, letterSpacing: "-0.04em", marginTop: 2 }}>
                      ${a.target}
                    </div>
                  </div>
                  <div style={{ flex: 1, padding: "0 8px 4px" }}>
                    <div style={{ height: 4, background: t.surfaceHi, borderRadius: 2, position: "relative" }}>
                      <div style={{
                        position: "absolute", left: 0, top: 0, bottom: 0,
                        width: `${hit ? 100 : Math.min(90, (a.target / a.current) * 100)}%`,
                        background: hit ? t.success : t.accent, borderRadius: 2,
                      }} />
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: mono, fontSize: 8, color: t.textMuted, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                      Current
                    </div>
                    <div style={{ fontFamily: display, fontSize: 17, color: t.text, fontWeight: 700, letterSpacing: "-0.04em", marginTop: 2 }}>
                      ${a.current}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// APP SHELL
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("home");
  const [city, setCity] = useState("all");
  const [currentSection, setCurrentSection] = useState<any>(null);
  const [currentEventId, setCurrentEventId] = useState<string>("ufc-328");
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [showCityPicker, setShowCityPicker] = useState(false);
  const [heroDismissed, setHeroDismissed] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const currentEvent = EVENTS.find(e => e.id === currentEventId) || EVENTS[0];

  const goEvent = (eventId: string) => { setCurrentEventId(eventId); setScreen("event"); };
  const goLimit = (s: any) => { setCurrentSection(s); setScreen("limit"); };
  const submitLimit = (target: number) => {
    setAlerts([{ id: Date.now(), event: currentEvent.title, emoji: currentEvent.emoji, section: currentSection.name, target, current: currentSection.currentLow, status: "watching", created: "just now" }, ...alerts]);
    setScreen("alerts");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1a1d24 0%, #0B0D10 60%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "20px 12px", fontFamily: sans,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        input[type="range"]::-webkit-slider-thumb {
          appearance: none; width: 18px; height: 18px; border-radius: 50%;
          background: ${t.accent}; cursor: pointer;
          box-shadow: 0 0 0 3px ${t.accent}30, 0 2px 6px rgba(0,0,0,0.4);
        }
        input[type="range"]::-moz-range-thumb {
          width: 18px; height: 18px; border-radius: 50%;
          background: ${t.accent}; cursor: pointer; border: none;
          box-shadow: 0 0 0 3px ${t.accent}30;
        }
        input[type="number"]::-webkit-inner-spin-button, input[type="number"]::-webkit-outer-spin-button { appearance: none; margin: 0; }
        input[type="number"] { -moz-appearance: textfield; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <div style={{
        width: 380, height: 780, maxHeight: "calc(100vh - 40px)",
        background: t.bg, borderRadius: 44, border: "10px solid #000",
        boxShadow: "0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.03)",
        overflow: "hidden", position: "relative", color: t.text,
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between",
          padding: "12px 22px 2px", fontSize: 12, color: t.text, fontWeight: 600, fontFamily: sans,
        }}>
          <span>3:42</span>
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            <div style={{ width: 14, height: 8, border: `1px solid ${t.text}`, borderRadius: 2, position: "relative", opacity: 0.8 }}>
              <div style={{ position: "absolute", inset: 1, background: t.text, width: "75%", borderRadius: 1 }} />
            </div>
          </div>
        </div>

        <div style={{ height: "calc(100% - 82px)", overflowY: "auto" }}>
          {showCityPicker ? (
            <CityPicker city={city} onSelect={(c) => { setCity(c); setShowCityPicker(false); }} onClose={() => setShowCityPicker(false)} />
          ) : (
            <>
              {screen === "home" && <HomeScreen onSelectEvent={goEvent} onOpenCity={() => setShowCityPicker(true)} city={city} heroDismissed={heroDismissed} onDismissHero={() => setHeroDismissed(true)} />}
              {screen === "event" && <EventDetail event={currentEvent} onBack={() => setScreen("home")} onCreateAlert={goLimit} />}
              {screen === "limit" && <LimitOrder event={currentEvent} section={currentSection} onBack={() => setScreen("event")} onSubmit={submitLimit} />}
              {screen === "alerts" && <Alerts alerts={alerts} bannerDismissed={bannerDismissed} onDismissBanner={() => setBannerDismissed(true)} />}
              {screen === "profile" && (
                <div style={{ padding: 40, textAlign: "center", color: t.textDim, fontFamily: mono, fontSize: 12 }}>
                  Profile placeholder
                </div>
              )}
            </>
          )}
        </div>

        {!showCityPicker && (screen === "home" || screen === "alerts" || screen === "profile") && (
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            background: `${t.bg}F5`, backdropFilter: "blur(20px)",
            borderTop: `1px solid ${t.border}`, display: "flex", padding: "10px 20px 18px",
          }}>
            {[{ id: "home", label: "Discover", Icon: Home }, { id: "alerts", label: "Alerts", Icon: Bell }, { id: "profile", label: "Me", Icon: User }].map(tab => {
              const active = screen === tab.id;
              return (
                <button key={tab.id} onClick={() => setScreen(tab.id)} style={{
                  all: "unset", cursor: "pointer", flex: 1,
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "4px 0",
                }}>
                  <tab.Icon size={19} color={active ? t.accent : t.textMuted} strokeWidth={active ? 2.5 : 2} />
                  <span style={{ fontFamily: sans, fontSize: 10, color: active ? t.accent : t.textMuted, fontWeight: 700, letterSpacing: "0.01em" }}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
