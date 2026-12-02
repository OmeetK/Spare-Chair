import { LIBRARIES } from "../data/libraryData";

// Library chips + floor dropdown, used on the Floors and Trends screens
export default function LibraryFilters({ library, floorId, onLibraryChange, onFloorChange }) {
  return (
    <div className="filters">
      <div className="filters__group">
        <span className="filters__label" id="library-filter-label">Library</span>
        <div className="chip-row" role="group" aria-labelledby="library-filter-label">
          {LIBRARIES.map((lib) => (
            <button
              key={lib.id}
              type="button"
              className="chip"
              aria-pressed={lib.id === library.id}
              onClick={() => onLibraryChange(lib.id)}
            >
              {lib.shortName}
            </button>
          ))}
        </div>
      </div>

      <label className="filters__group">
        <span className="filters__label">Floor</span>
        <select
          className="select filters__select"
          value={floorId}
          onChange={(e) => onFloorChange(e.target.value)}
          disabled={library.floors.length === 1}
        >
          <option value="all">All floors</option>
          {library.floors.map((floor) => (
            <option key={floor.id} value={floor.id}>
              {floor.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
