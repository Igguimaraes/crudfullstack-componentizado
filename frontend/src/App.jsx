import { useMemo, useState } from "react";
import Filters from "./components/Filter/Filters";
import Toolbar from "./components/Toolbar/Toolbar";
import UserForm from "./components/UserForm/UserForm";
import useUsers from "./hooks/useUsers";
import UserList from "./components/UserList/UserList";
import UserRow from "./components/UserRow/UserRow";

export default function App() {
  const { users, loading, saving, error, stats, actions } = useUsers();

  const [filters, setFilters] = useState({
    query: "",
    stateUF: "",
    order: "az",
  });
  const [page, setPage] = useState(1);
  const pageSize = 5;

  function updateFilters(patch) {
    setFilters((prev) => ({ ...prev, ...patch }));
  }

  const view = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const uf = filters.stateUF.trim().toLowerCase();

    let arr = [...users];

    if (q) {
      arr = arr.filter((u) =>
        `${u.name} ${u.lastName}`.toLowerCase().includes(q),
      );
    }

    if (uf) {
      arr = arr.filter((u) =>
        (u.address.state || "").toLowerCase().includes(uf),
      );
    }

    arr.sort((a, b) => {
      const A = `${a.name} ${a.lastName}`.toLowerCase();
      const B = `${b.name} ${b.lastName}`.toLowerCase();
      return filters.order === "az" ? A.localeCompare(B) : B.localeCompare(A);
    });

    return arr;
  }, [users, filters]);
  return (
    <section>
      <UserForm onAdd={actions.add} disabled={loading || saving} />
      <div>
        <Toolbar
          onReset={actions.loadUsers}
          total={stats.total}
          novos={stats.novos}
          onClearAll={actions.clearAllLocal}
          onClearNew={actions.clearNewLocal}
          disabled={loading || saving}
        />
        <Filters
          query={filters.query}
          stateUF={filters.stateUF}
          order={filters.order}
          onChangeFilter={updateFilters}
        />

        {error && <p style={{ color: "crimson" }}>Error: {error}</p>}
        {(loading || saving) && <p> Carregando...</p>}

        {!loading && !error && (
          <UserList
            users={view}
            page={page}
            pageSize={pageSize}
            onPageChange={setPage}
            renderRow={(u) => (
              <UserRow
                key={u.id}
                user={u}
                onUpdate={actions.update}
                onRemove={actions.remove}
                disabled={saving}
              />
            )}
          />
        )}
      </div>
    </section>
  );
}
