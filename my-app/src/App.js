import { useState } from "react";
import "./App.css";

import AppHeader from "./components/AppHeader";
import TabBar from "./components/TabBar";

import Landing from "./pages/Landing";
import CheckIn from "./pages/CheckIn";
import Home from "./pages/Home";
import Floors from "./pages/Floors";
import FloorDetail from "./pages/FloorDetail";
import Trends from "./pages/Trends";
import NotificationSettings from "./pages/NotificationSettings";
import NotificationPreview from "./pages/NotificationPreview";

// Which bottom tab is highlighted on each screen.
// Screens not listed here (landing, check-in) don't show the tab bar.
const TAB_FOR_PAGE = {
  home: "home",
  settings: "home",
  preview: "home",
  floors: "floors",
  floorDetail: "floors",
  trends: "trends",
};

export default function App() {
  // ----- App state -----
  const [page, setPage] = useState("landing");          // which screen is showing
  const [selectedFloorId, setSelectedFloorId] = useState("second"); // floor shown on Floor detail
  const [checkIn, setCheckIn] = useState(null);         // { floorId, email } once checked in
  const [reminders, setReminders] = useState({ enabled: true, interval: "Every 2 hours" });

  function navigate(nextPage) {
    setPage(nextPage);
    window.scrollTo(0, 0);
  }

  // ----- Screen 1 has its own full-screen layout -----
  if (page === "landing") {
    return (
      <div className="app">
        <Landing onScan={() => navigate("checkin")} />
      </div>
    );
  }

  // ----- Pick the screen to show -----
  let screen;
  switch (page) {
    case "checkin":
      screen = (
        <CheckIn
          onConfirm={(details) => {
            setCheckIn(details);
            navigate("home");
          }}
        />
      );
      break;
    case "floors":
      screen = (
        <Floors
          onOpenFloor={(floorId) => {
            setSelectedFloorId(floorId);
            navigate("floorDetail");
          }}
        />
      );
      break;
    case "floorDetail":
      screen = <FloorDetail floorId={selectedFloorId} onBack={() => navigate("floors")} />;
      break;
    case "trends":
      screen = <Trends />;
      break;
    case "settings":
      screen = (
        <NotificationSettings
          settings={reminders}
          onChange={setReminders}
          onBack={() => navigate("home")}
          onPreview={() => navigate("preview")}
        />
      );
      break;
    case "preview":
      screen = (
        <NotificationPreview
          onBack={() => navigate("home")}
          onStay={() => navigate("home")}
          onEnd={() => {
            setCheckIn(null);
            navigate("landing");
          }}
        />
      );
      break;
    case "home":
    default:
      screen = <Home checkIn={checkIn} onNavigate={navigate} />;
  }

  const activeTab = TAB_FOR_PAGE[page];

  // ----- Shared layout: header, screen, tab bar -----
  return (
    <div className="app">
      <AppHeader />
      <main className={page === "checkin" ? undefined : "app__main"}>{screen}</main>
      {activeTab && <TabBar activeTab={activeTab} onNavigate={navigate} />}
    </div>
  );
}
