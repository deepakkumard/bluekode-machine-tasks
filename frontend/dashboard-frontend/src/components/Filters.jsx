export default function Filters({ filters, onChange }) {
  return (
    <div style={{ marginBottom: 20, display: "flex", gap: 10 }}>
      <select
        value={filters.category}
        onChange={(e) => onChange({ category: e.target.value })}
      >
        <option value="">All Categories</option>
        <option value="Sales">Sales</option>
        <option value="Marketing">Marketing</option>
      </select>

      <input
        type="text"
        placeholder="Search by name"
        value={filters.search}
        onChange={(e) => onChange({ search: e.target.value })}
      />

      <input
        type="number"
        placeholder="Min Value"
        value={filters.minValue}
        onChange={(e) => onChange({ minValue: e.target.value })}
      />

      <input
        type="number"
        placeholder="Max Value"
        value={filters.maxValue}
        onChange={(e) => onChange({ maxValue: e.target.value })}
      />
    </div>
  );
}
