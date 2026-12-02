const TABS = [
  { id: "home", label: "Home" },
  { id: "floors", label: "Floors" },
  { id: "trends", label: "Trends" },
];

// Bottom navigation: Home / Floors / Trends
export default function TabBar({ activeTab, onNavigate }) {
  return (
    <nav className="tab-bar" aria-label="Main">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className="tab-bar__item"
          aria-current={activeTab === tab.id ? "page" : undefined}
          onClick={() => onNavigate(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
