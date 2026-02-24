import { api } from "./api";

export async function getUsers() {
  return (api.request("/users"), console.log("api", api));
}

export async function createUser(payload) {
  return api.request(`/users`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateUser(id, patch) {
  return api.request(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(patch),
  });
}

export async function deleteUser(id) {
  return api.request(`/users/${id}`, { method: "DELETE" });
}
