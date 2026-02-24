import { useEffect, useMemo, useState } from "react";
import { createUser, getUsers, updateUser } from "../services/userApi";

function normalizeApi(u) {
  return {
    id: u.id,
    name: u.name ?? "",
    lastName: u.lastName ?? "",
    email: u.email ?? "",
    birthDate: u.birthDate ?? "",
    phone: u.phone ?? "",
    password: u.password ?? "",
    address: {
      city: u.address?.city ?? "",
      state: u.address?.state ?? "",
    },
    isNew: Boolean(u.isNew),
  };
}

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  async function loadUsers() {
    try {
      setLoading(true);
      setError(null);
      const data = await getUsers();
      const mapped = Array.isArray(data) ? data.map(normalizeApi) : [];
      console.log("mapped", mapped);
      setUsers(mapped);
    } catch (e) {
      setError(e?.message || "Erro ao carregar usuários");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    console.log("USERS ATUALIZADOS: ", users);
  }, [users]);

  async function add(payload) {
    try {
      setSaving(true);
      setError(null);

      const created = await createUser({ ...payload, isNew: true });
      setUsers((prev) => [...prev, normalizeApi(created)]);
    } catch (e) {
      setError(e?.message || "Erro ao criar usuário");
    } finally {
      setSaving(false);
    }
  }

  async function update(id, patch) {
    try {
      setSaving(true);
      setError(null);

      const current = users.find((u) => u.id === id);
      if (!current) throw new Error("Erro ao encontrar usuário");
      const next = {
        ...current,
        ...patch,
        address: { ...current.address, ...patch.address },
      };
      const updated = await updateUser(id, next);
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? normalizeApi(updated) : u)),
      );
    } catch (e) {
      setError(e?.message || "Erro ao atualizar usuário!");
    } finally {
      setSaving(false);
    }
  }

  function remove(id) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  function clearAllLocal() {
    setUsers([]);
  }

  function clearNewLocal() {
    setUsers((prev) => prev.filter((u) => !u.isNew));
  }

  const stats = useMemo(() => {
    const total = users.length;
    const novos = users.filter((u) => u.isNew).length;
    return { total, novos };
  }, [users]);

  return {
    users,
    loading,
    saving,
    error,
    stats,
    actions: {
      add,
      update,
      loadUsers,
      remove,
      clearAllLocal,
      clearNewLocal,
    },
  };
}
