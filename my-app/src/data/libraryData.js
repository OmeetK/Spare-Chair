// =========================================================
// All hardcoded values for the app live in this one file.
// Later, each export here can be replaced by a call to the backend API.
// Seat counts and trend numbers are sample data; hours are approximate.
// =========================================================

export const APP_TITLE = "Spare Chair";
export const HEADER_TITLE = "Spare Chair";
export const DEFAULT_LIBRARY_ID = "D.B. Weldon Library";

// Each library has its hours, how busy it tends to be compared with Weldon
// (busyness), and its floors. Each floor lists its seating areas.
// Floor and library totals are calculated from the seating areas, so they always add up.
export const LIBRARIES = [
  {
    id: "weldon",
    name: "D.B. Weldon Library",
    shortName: "Weldon",
    address: "1335 Western Rd",
    openHour: 8,
    closeHour: 23,
    busyness: 1.0,
    floors: [
      {
        id: "ground",
        name: "Ground Floor",
        spaces: [
          { type: "Individual study", occupied: 40, capacity: 60 },
          { type: "Group rooms", occupied: 20, capacity: 40 },
          { type: "Lounge seating", occupied: 36, capacity: 50 },
        ],
      },
      {
        id: "main",
        name: "Main Floor",
        spaces: [
          { type: "Individual study", occupied: 110, capacity: 120 },
          { type: "Group rooms", occupied: 55, capacity: 70 },
          { type: "Lounge seating", occupied: 40, capacity: 60 },
        ],
      },
      {
        id: "mezzanine",
        name: "Mezzanine",
        spaces: [
          { type: "Individual study", occupied: 24, capacity: 50 },
          { type: "Lounge seating", occupied: 12, capacity: 30 },
        ],
      },
      {
        id: "second",
        name: "Second Floor",
        spaces: [
          { type: "Individual study", occupied: 120, capacity: 200 },
          { type: "Group rooms", occupied: 60, capacity: 100 },
          { type: "Lounge seating", occupied: 40, capacity: 100 },
        ],
      },
      {
        id: "third",
        name: "Third Floor",
        spaces: [
          { type: "Individual study", occupied: 72, capacity: 80 },
          { type: "Group rooms", occupied: 30, capacity: 40 },
        ],
      },
      {
        id: "fourth",
        name: "Fourth Floor",
        spaces: [
          { type: "Individual study", occupied: 60, capacity: 70 },
          { type: "Group rooms", occupied: 28, capacity: 40 },
        ],
      },
      {
        id: "fifth",
        name: "Fifth Floor",
        spaces: [{ type: "Silent study", occupied: 69, capacity: 90 }],
      },
    ],
  },
  {
    id: "taylor",
    name: "Allyn & Betty Taylor Library",
    shortName: "Taylor",
    address: "1151 Middlesex Dr",
    openHour: 8,
    closeHour: 20,
    busyness: 0.95,
    floors: [
      {
        id: "lower",
        name: "Lower Level",
        spaces: [
          { type: "Individual study", occupied: 50, capacity: 80 },
          { type: "Group rooms", occupied: 20, capacity: 30 },
        ],
      },
      {
        id: "main",
        name: "Main Floor",
        spaces: [
          { type: "Individual study", occupied: 70, capacity: 90 },
          { type: "Computer stations", occupied: 35, capacity: 40 },
          { type: "Lounge seating", occupied: 20, capacity: 40 },
        ],
      },
      {
        id: "second",
        name: "Second Floor",
        spaces: [
          { type: "Individual study", occupied: 60, capacity: 100 },
          { type: "Group rooms", occupied: 30, capacity: 40 },
        ],
      },
      {
        id: "third",
        name: "Third Floor",
        spaces: [{ type: "Silent study", occupied: 45, capacity: 80 }],
      },
    ],
  },
  {
    id: "johnston",
    name: 'C.B. "Bud" Johnston Library',
    shortName: "Johnston",
    address: "1255 Western Rd, Room 1250",
    openHour: 9,
    closeHour: 18,
    busyness: 0.85,
    floors: [
      {
        id: "main",
        name: "Main Floor",
        spaces: [
          { type: "Individual study", occupied: 30, capacity: 40 },
          { type: "Group rooms", occupied: 24, capacity: 30 },
          { type: "Computer stations", occupied: 12, capacity: 20 },
        ],
      },
    ],
  },
  {
    id: "erc",
    name: "Education Resource Centre",
    shortName: "Education",
    address: "1137 Western Rd, Room 1135",
    openHour: 10,
    closeHour: 18,
    busyness: 0.55,
    floors: [
      {
        id: "main",
        name: "Main Floor",
        spaces: [
          { type: "Individual study", occupied: 18, capacity: 40 },
          { type: "Group rooms", occupied: 8, capacity: 16 },
          { type: "Curriculum lab", occupied: 6, capacity: 20 },
        ],
      },
    ],
  },
  {
    id: "arcc",
    name: "Archives and Research Collections Centre",
    shortName: "Archives",
    address: "1335 Western Rd",
    openHour: 10,
    closeHour: 16,
    busyness: 0.4,
    floors: [
      {
        id: "reading",
        name: "Reading Room",
        spaces: [{ type: "Reading tables", occupied: 6, capacity: 24 }],
      },
    ],
  },
];

// ---------- Lookups and totals ----------
export function getLibrary(id) {
  return LIBRARIES.find((l) => l.id === id) ?? LIBRARIES[0];
}

export function getFloor(library, floorId) {
  return library.floors.find((f) => f.id === floorId) ?? library.floors[0];
}

function totals(items) {
  const occupied = items.reduce((sum, i) => sum + i.occupied, 0);
  const capacity = items.reduce((sum, i) => sum + i.capacity, 0);
  return { occupied, capacity, percent: Math.round((occupied / capacity) * 100) };
}

export function floorTotals(floor) {
  return totals(floor.spaces);
}

export function libraryTotals(library) {
  return totals(library.floors.map(floorTotals)); // Weldon: 816 / 1,200 = 68%
}

// "Quiet" / "Busy" / "Very busy" label and colour for a percentage
export function occupancyLevel(percent) {
  if (percent >= 85) return { label: "Very busy", tone: "high" };
  if (percent >= 60) return { label: "Busy", tone: "medium" };
  return { label: "Quiet", tone: "low" };
}

// ---------- Time formatting ----------
export function formatHour(hour) {
  const h = hour % 24;
  const suffix = h < 12 ? "AM" : "PM";
  return `${h % 12 === 0 ? 12 : h % 12} ${suffix}`;
}

export function hoursText(library) {
  return `${formatHour(library.openHour)} – ${formatHour(library.closeHour)}`;
}

// ---------- Occupancy trends ----------
export const TREND_RANGES = [
  { id: "today", label: "Today" },
  { id: "week", label: "This week" },
  { id: "month", label: "This month" },
];

// Typical share of seats taken at each hour, weekday and week of the month
// (based on previous weeks). Each library's busyness scales these.
const HOUR_CURVE = {
  8: 0.14, 9: 0.27, 10: 0.45, 11: 0.6, 12: 0.68, 13: 0.82, 14: 0.92, 15: 0.88,
  16: 0.76, 17: 0.62, 18: 0.65, 19: 0.72, 20: 0.58, 21: 0.42, 22: 0.25,
};
const WEEK_DAYS = [
  { label: "Mon", full: "Monday", day: 1, level: 0.78 },
  { label: "Tue", full: "Tuesday", day: 2, level: 0.86 },
  { label: "Wed", full: "Wednesday", day: 3, level: 0.83 },
  { label: "Thu", full: "Thursday", day: 4, level: 0.74 },
  { label: "Fri", full: "Friday", day: 5, level: 0.5 },
  { label: "Sat", full: "Saturday", day: 6, level: 0.34 },
  { label: "Sun", full: "Sunday", day: 0, level: 0.42 },
];
const MONTH_WEEKS = [
  { label: "Wk 1", full: "week 1", level: 0.56 },
  { label: "Wk 2", full: "week 2", level: 0.65 },
  { label: "Wk 3", full: "week 3", level: 0.78 },
  { label: "Wk 4", full: "week 4", level: 0.9 },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Returns everything the charts need for one library (and optionally one floor):
// bars, busiest, quietest, average and a plain-English summary.
export function getTrend(library, floorId, range) {
  // A floor that is fuller than its library right now is assumed to be busier in general too.
  let scale = library.busyness;
  if (floorId && floorId !== "all") {
    const floorPct = floorTotals(getFloor(library, floorId)).percent;
    scale *= clamp(floorPct / libraryTotals(library).percent, 0.5, 1.35);
  }
  // If the busiest point would go past 95%, shrink everything evenly so the shape stays realistic
  const busiestLevel = { today: 0.92, week: 0.86, month: 0.9 }[range] ?? 0.92;
  scale = Math.min(scale, 0.95 / busiestLevel);
  const toPercent = (level) => clamp(Math.round(level * scale * 100), 2, 95);
  const now = new Date();

  let bars;
  if (range === "week") {
    bars = WEEK_DAYS.map((d) => ({
      key: d.label, label: d.label, full: d.full,
      value: toPercent(d.level), isNow: d.day === now.getDay(),
    }));
  } else if (range === "month") {
    const currentWeek = Math.min(4, Math.ceil(now.getDate() / 7));
    bars = MONTH_WEEKS.map((w, i) => ({
      key: w.label, label: w.label, full: w.full,
      value: toPercent(w.level), isNow: i + 1 === currentWeek,
    }));
  } else {
    bars = [];
    for (let hour = library.openHour; hour < library.closeHour; hour++) {
      const time = formatHour(hour);
      bars.push({
        key: hour,
        label: time.replace(" AM", "a").replace(" PM", "p"),
        full: time,
        hour,
        value: toPercent(HOUR_CURVE[hour] ?? 0.1),
        isNow: hour === now.getHours(),
      });
    }
  }

  const peak = bars.reduce((a, b) => (b.value > a.value ? b : a));
  const quietest = bars.reduce((a, b) => (b.value < a.value ? b : a));
  const average = Math.round(bars.reduce((sum, b) => sum + b.value, 0) / bars.length);

  let headline;
  let detail;
  if (range === "week") {
    headline = `Busiest on ${peak.full}s`;
    detail = `${quietest.full}s are the quietest, at about ${quietest.value}% full.`;
  } else if (range === "month") {
    headline = `Busiest in ${peak.full} of the month`;
    detail = `Expect about ${peak.value}% full then, compared with ${quietest.value}% in ${quietest.full}.`;
  } else {
    const period = peak.hour < 12 ? "morning" : peak.hour < 17 ? "afternoon" : "evening";
    headline = `Busiest in the ${period}`;
    detail = `Peaks around ${peak.full} at ${peak.value}% full. For the best chance of a seat, come around ${quietest.full}.`;
  }

  return { bars, peak, quietest, average, headline, detail };
}

// ---------- Notifications ----------
export const REMINDER_INTERVALS = ["Every hour", "Every 2 hours", "Every 3 hours", "Every 4 hours"];
export const CONFIRM_WINDOW_MINUTES = 15;
