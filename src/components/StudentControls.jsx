export default function StudentControls({
  filter,
  setFilter,
  search,
  setSearch,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="controls">
      <div className="filters">
        {["all", "pass", "fail"].map((type) => (
          <button
            key={type}
            className={`filter-btn ${filter === type ? "active" : ""}`}
            onClick={() => setFilter(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      <input
        className="input search"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
        className="btn sort-btn"
        onClick={() =>
          setSortOrder(sortOrder === "asc" ? "desc" : "asc")
        }
      >
        Sort: {sortOrder === "asc" ? "Low → High" : "High → Low"}
      </button>
    </div>
  );
}
