import BookIcon from "./BookIcon";
import { LIBRARY_NAME } from "../data/libraryData";

// Top bar shown on every screen except the QR landing page
export default function AppHeader() {
  return (
    <header className="app-header">
      <BookIcon className="app-header__logo" />
      <span className="app-header__title">{LIBRARY_NAME}</span>
    </header>
  );
}
