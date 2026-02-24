import { useState } from "react";

function formartDate(value) {
  if (!value) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const y = String(d.getFullYear());
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}

export default function UserRown({ user, onRemove, onUpdate, disabled }) {
  const [form, setForm] = useState({
    name: user.name,
    lastName: user.lastName,
    email: user.email,
    birthDate: formartDate(user.birthDate),
    phone: String(user.phone ?? ""),
    password: String(user.password ?? ""),
    address: {
      city: user.address?.city,
      state: user.address?.state,
    },
  });
  const [editing, setEditing] = useState(false);

  function setField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function setAddress(field, value) {
    setForm((prev) => ({
      ...prev,
      address: { ...prev.address, [field]: value },
    }));
  }

  function save() {
    const patch = {
      name: form.name.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      birthDate: formartDate(form.birthDate),
      phone: form.phone.trim(),
      password: form.password.trim(),
      address: {
        city: form.address?.city.trim(),
        state: form.address?.state.trim(),
      },
    };

    const ok =
      patch.name &&
      patch.lastName &&
      patch.email &&
      patch.birthDate &&
      patch.phone &&
      patch.password &&
      patch.address.city &&
      patch.address.state;

    if (!ok) return;
    onUpdate(user.id, patch);
    setEditing(false);
  }

  function cancel() {
    setEditing(false);
    setForm({
      name: user.name,
      lastName: user.lastName,
      email: user.email,
      birthDate: formartDate(user.birthDate),
      phone: String(user.phone ?? ""),
      password: String(user.password ?? ""),
      address: {
        city: user.address?.city,
        state: user.address?.state,
      },
    });
  }

  return (
    <li>
      {editing ? (
        <>
          <input
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="Nome"
          />
          <input
            value={form.lastName}
            onChange={(e) => setField("lastName", e.target.value)}
            placeholder="Sobre Nome"
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setField("email", e.target.value)}
            placeholder="E-mail"
          />
          <input
            type="date"
            value={form.birthDate}
            onChange={(e) => setField("birthDate", e.target.value)}
            placeholder="Nascimento"
          />
          <input
            value={form.phone}
            onChange={(e) => setField("phone", e.target.value)}
            placeholder="Telefone"
          />
          <input
            value={form.address.city}
            onChange={(e) => setAddress("city", e.target.value)}
            placeholder="Cidade"
          />
          <input
            value={form.address.state}
            onChange={(e) => setAddress("state", e.target.value)}
            placeholder="Estado"
          />
          <input
            type="password"
            value={form.password}
            onChange={(e) => setField("password", e.target.value)}
            placeholder="Senha"
          />
          <button onClick={save} disabled={disabled}>
            Salvar
          </button>
          <button onClick={cancel} disabled={disabled}>
            Cancelar
          </button>
        </>
      ) : (
        <>
          <strong>
            {user.name} {user.lastName}
          </strong>

          <p>Email: {user.email}</p>
          <p>
            Cidade: {user.address?.city} Estado: {user.address?.state}
          </p>
          <p>Telefone: {user.phone}</p>

          <button onClick={() => setEditing(true)}>Editar</button>
          <button onClick={() => onRemove(user.id)}>Remover</button>
        </>
      )}
    </li>
  );
}
