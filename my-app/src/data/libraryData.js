// =========================================================
// All hardcoded values for the app live in this one file.
// Later, each export here can be replaced by a call to the backend API.
// =========================================================

export const LIBRARY_NAME = "Weldon Library";

// Each floor lists its seating areas. Floor and library totals are calculated
// from these numbers, so everything always adds up.
export const FLOORS = [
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
];

// ---------- Helpers ----------
export function floorTotals(floor) {
  const occupied = floor.spaces.reduce((sum, s) => sum + s.occupied, 0);
  const capacity = floor.spaces.reduce((sum, s) => sum + s.capacity, 0);
  return { occupied, capacity, percent: Math.round((occupied / capacity) * 100) };
}

export function libraryTotals() {
  const occupied = FLOORS.reduce((sum, f) => sum + floorTotals(f).occupied, 0);
  const capacity = FLOORS.reduce((sum, f) => sum + floorTotals(f).capacity, 0);
  return { occupied, capacity, percent: Math.round((occupied / capacity) * 100) }; // 816 / 1,200 = 68%
}

export function getFloor(id) {
  return FLOORS.find((f) => f.id === id) ?? FLOORS[0];
}

// ---------- Occupancy trends (percent of seats taken) ----------
export const TREND_RANGES = [
  { id: "today", label: "Today" },
  { id: "week", label: "This week" },
  { id: "month", label: "This month" },
];

// Short version for the Home screen chart
export const HOME_TRENDS = {
  today: {
    bars: [
      { label: "Morning", value: 35 },
      { label: "Afternoon", value: 82 },
      { label: "Evening", value: 64 },
    ],
    caption: "Busiest in the afternoon",
  },
  week: {
    bars: [
      { label: "Mon", value: 70 },
      { label: "Wed", value: 78 },
      { label: "Fri", value: 45 },
    ],
    caption: "Busiest midweek",
  },
  month: {
    bars: [
      { label: "Wk 1", value: 52 },
      { label: "Wk 2", value: 61 },
      { label: "Wk 4", value: 84 },
    ],
    caption: "Busiest near the end of the month",
  },
};

// Detailed version for the Trends screen
export const DETAILED_TRENDS = {
  today: {
    bars: [
      { label: "8a", value: 12 }, { label: "9a", value: 24 }, { label: "10a", value: 41 },
      { label: "11a", value: 55 }, { label: "12p", value: 63 }, { label: "1p", value: 78 },
      { label: "2p", value: 88 }, { label: "3p", value: 84 }, { label: "4p", value: 70 },
      { label: "5p", value: 58 }, { label: "6p", value: 61 }, { label: "7p", value: 68 },
      { label: "8p", value: 52 }, { label: "9p", value: 30 },
    ],
    caption: "Busiest in the afternoon",
    peak: "2 PM · 88% full",
    quietest: "8 AM · 12% full",
  },
  week: {
    bars: [
      { label: "Sun", value: 38 }, { label: "Mon", value: 72 }, { label: "Tue", value: 80 },
      { label: "Wed", value: 77 }, { label: "Thu", value: 69 }, { label: "Fri", value: 46 },
      { label: "Sat", value: 31 },
    ],
    caption: "Busiest on Tuesdays",
    peak: "Tuesday · 80% full",
    quietest: "Saturday · 31% full",
  },
  month: {
    bars: [
      { label: "Week 1", value: 52 }, { label: "Week 2", value: 61 },
      { label: "Week 3", value: 74 }, { label: "Week 4", value: 86 },
    ],
    caption: "Busiest near the end of the month",
    peak: "Week 4 · 86% full",
    quietest: "Week 1 · 52% full",
  },
};

// ---------- Notifications ----------
export const REMINDER_INTERVALS = ["Every hour", "Every 2 hours", "Every 3 hours", "Every 4 hours"];
export const CONFIRM_WINDOW_MINUTES = 15;
