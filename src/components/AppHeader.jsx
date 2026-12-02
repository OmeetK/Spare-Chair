import { useEffect, useRef, useState } from "react";
import teamLogo from "../assets/team-logo.png";
import { HEADER_TITLE } from "../data/libraryData";

// Pages listed in the menu. Some screens belong to a parent item
// (e.g. Floor detail highlights "Floors").
const MENU_ITEMS = [
  { id: "home", label: "Home", matches: ["home"] },
  { id: "floors", label: "Floors", matches: ["floors", "floorDetail"] },
  { id: "trends", label: "Trends", matches: ["trends"] },
  { id: "settings", label: "Notification Settings", matches: ["settings", "preview"] },
];

// Top bar: team logo (opens the page menu) + title.
// Shown on every screen except the QR landing page.
export default function AppHeader({ currentPage, onNavigate, checkedIn, onCheckOut }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close the menu when clicking outside it or pressing Escape
  useEffect(() => {
    if (!open) return undefined;
    function handleClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) setOpen(false);
    }
    function handleKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  function go(page) {
    setOpen(false);
    onNavigate(page);
  }

  return (
    <header className="app-header">
      <div className="app-header__inner" ref={menuRef}>
        <button
          type="button"
          className="logo-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="page-menu"
          onClick={() => setOpen(!open)}
        >
          <img src={teamLogo} alt="" className="logo-button__img" />
        </button>
        <span className="app-header__title">{HEADER_TITLE}</span>

        {open && (
          <nav id="page-menu" className="page-menu" aria-label="Pages">
            <ul className="page-menu__list">
              {MENU_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="page-menu__item"
                    aria-current={item.matches.includes(currentPage) ? "page" : undefined}
                    onClick={() => go(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="page-menu__divider" />

            {checkedIn ? (
              <button
                type="button"
                className="page-menu__item"
                onClick={() => {
                  setOpen(false);
                  onCheckOut();
                }}
              >
                Check out
              </button>
            ) : (
              <button
                type="button"
                className="page-menu__item"
                aria-current={currentPage === "checkin" ? "page" : undefined}
                onClick={() => go("checkin")}
              >
                Check in
              </button>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
