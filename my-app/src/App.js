import { useState } from "react";
import "./App.css";
import "./polish.css"; // finished look + responsive layout (loads after App.css)

import AppHeader from "./components/AppHeader";

import Landing from "./pages/Landing";
import CheckIn from "./pages/CheckIn";
import Home from "./pages/Home";
import Floors from "./pages/Floors";
import FloorDetail from "./pages/FloorDetail";
import Trends from "./pages/Trends";
import NotificationSettings from "./pages/NotificationSettings";
import NotificationPreview from "./pages/NotificationPreview";

import { DEFAULT_LIBRARY_ID } from "./data/libraryData";

export default function App() {
  // ----- App state -----
  const [page, setPage] = useState("checkin");                   // first screen: the check-in form
  const [libraryId, setLibraryId] = useState(DEFAULT_LIBRARY_ID); // library chosen in the filters
  const [floorFilter, setFloorFilter] = useState("all");          // floor chosen in the filters
  const [selectedFloorId, setSelectedFloorId] = useState(null);   // floor shown on Floor detail
  const [checkIn, setCheckIn] = useState(null);                   // { libraryId, floorId, email, time }
  const [reminders, setReminders] = useState({ enabled: true, interval: "Every 2 hours" });

  function navigate(nextPage) {
    setPage(nextPage);
    window.scrollTo(0, 0);
  }

  // Changing library resets the floor filter, because floors differ between libraries
  function changeLibrary(id) {
    setLibraryId(id);
    setFloorFilter("all");
  }

  function checkOut() {
    setCheckIn(null);
    navigate("checkin"); // back to the check-in form
  }

  // Filters shared by the Floors and Trends screens, so the choice carries between tabs
  const filterProps = {
    libraryId,
    floorFilter,
    onLibraryChange: changeLibrary,
    onFloorChange: setFloorFilter,
  };

  // ----- Pick the screen to show -----
  // Page names are lowercase and must match exactly: "checkin", "home", "floors",
  // "floorDetail", "trends", "settings", "preview", "landing".
  let screen;
  switch (page) {
    case "landing":
      screen = <Landing onScan={() => navigate("checkin")} onBrowse={() => navigate("home")} />;
      break;
    case "checkin":
      screen = (
        <CheckIn
          onConfirm={(details) => {
            setCheckIn(details);
            changeLibrary(details.libraryId); // show the library they checked into
            navigate("home");
          }}
          onBrowse={() => navigate("home")}
          onSkip={() => navigate("home")}
        />
      );
      break;
    case "floors":
      screen = (
        <Floors
          {...filterProps}
          onOpenFloor={(floorId) => {
            setSelectedFloorId(floorId);
            navigate("floorDetail");
          }}
        />
      );
      break;
    case "floorDetail":
      screen = (
        <FloorDetail libraryId={libraryId} floorId={selectedFloorId} onBack={() => navigate("floors")} />
      );
      break;
    case "trends":
      screen = <Trends {...filterProps} />;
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
          libraryId={checkIn?.libraryId ?? libraryId}
          onBack={() => navigate("home")}
          onStay={() => navigate("home")}
          onEnd={checkOut}
        />
      );
      break;
    case "home":
    default:
      screen = (
        <Home
          libraryId={libraryId}
          checkIn={checkIn}
          onNavigate={navigate}
          onCheckOut={checkOut}
          onOpenLibrary={(id) => {
            changeLibrary(id);
            navigate("floors");
          }}
        />
      );
  }

  // ----- Shared layout: header (with the logo menu) + screen -----
  // Every page, including the QR page and check-in form, has the menu,
  // so students can move around whether or not they have checked in.
  return (
    <div className="app">
      <AppHeader
        currentPage={page}
        onNavigate={navigate}
        checkedIn={Boolean(checkIn)}
        onCheckOut={checkOut}
      />
      <main className={page === "landing" ? "app__landing" : "app__main"}>{screen}</main>
    </div>
  );
}