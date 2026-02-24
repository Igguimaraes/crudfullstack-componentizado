export default function UserList({
  users,
  page,
  pageSize,
  onPageChange,
  renderRow,
}) {
  const total = users.length;
  const pages = Math.max(1, Math.ceil(total, pageSize));

  const safePage = Math.min(Math.max(1, page), pages);
  const start = (safePage - 1) * pageSize;
  const end = start + pageSize;

  const slice = users.slice(start, end);

  return (
    <>
      <ul>{slice.map(renderRow)}</ul>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button
          onClick={() => onPageChange(safePage - 1)}
          disabled={safePage <= 1}
        >
          Anterior
        </button>
        <span>
          Página <b>{safePage} </b> / <b>{pages} </b>
        </span>
        <button
          onClick={() => onPageChange(safePage + 1)}
          disabled={safePage >= pages}
        >
          Próxima
        </button>
      </div>
    </>
  );
}
