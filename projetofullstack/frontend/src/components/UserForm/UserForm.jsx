import { useState } from "react";

const empty = {
  name: "",
  lastName: "",
  email: "",
  birthDate: "",
  phone: "",
  password: "",
  address: {
    city: "",
    state: "",
  },
};

export default function UserForm({ onAdd, disabled }) {
  const [form, setForm] = useState(empty);

  function setField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function setAddress(field, value) {
    setForm((prev) => ({
      ...prev,
      address: { ...prev.address, [field]: value },
    }));
  }

  function submit() {
    const payload = {
      name: form.name.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      birthDate: form.birthDate.trim(),
      phone: form.phone.trim(),
      password: form.password.trim(),
      address: {
        city: form.address.city.trim(),
        state: form.address.state.trim(),
      },
    };

    const ok =
      payload.name &&
      payload.lastName &&
      payload.email &&
      payload.birthDate &&
      payload.phone &&
      payload.password &&
      payload.address.city &&
      payload.address.state;

    if (!ok) return;

    onAdd(payload);
    setForm(empty);
  }

  return (
    <div>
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
      <button onClick={submit} disabled={disabled}>
        Cdastrar
      </button>
    </div>
  );
}
