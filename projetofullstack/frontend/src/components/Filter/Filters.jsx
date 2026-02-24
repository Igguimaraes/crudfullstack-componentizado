export default function Filters({ query, stateUF, order, onChangeFilter }) {
  return (
    <div
      style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}
    >
      <input
        value={query}
        onChange={(e) => onChangeFilter({ query: e.target.value })}
        placeholder="Filtrar por nome"
      />
      <input
        value={stateUF}
        onChange={(e) => onChangeFilter({ stateUF: e.target.value })}
        placeholder="Filtar por UF (ex: SP)..."
      />

      <select
        value={order}
        onChange={(e) => onChangeFilter({ order: e.target.value })}
      >
        <option value="az">A-Z</option>
        <option value="za">Z-A</option>
      </select>
    </div>
  );
}
