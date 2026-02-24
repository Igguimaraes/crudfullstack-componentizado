export default function Toolbar({
  total,
  novos,
  onReset,
  onClearAll,
  onClearNew,
  disabled,
}) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
      <button onClick={onReset} disabled={disabled}>
        Reset
      </button>
      <button onClick={onClearAll} disabled={disabled}>
        Remover
      </button>
      <button onClick={onClearNew} disabled={disabled}>
        novos
      </button>
      <p>
        <strong>
          Total: <b>{total} </b> / Novos: <b>{novos} </b>
        </strong>
      </p>
    </div>
  );
}
