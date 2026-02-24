import * as service from "../services/user.service.js";
import { fail, ok } from "../utils/response.js";

export async function getUsers(req, res, next) {
  try {
    const users = await service.listUsers();
    return ok(res, users);
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const user = await service.createUser(req.body);
    return ok(res, user, 201);
  } catch (err) {
    next(err);
  }
  console.log(req.body);
}

export async function update(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isFinite(id)) {
    return fail(res, "ID inválido", 400);
  }
  try {
    const user = await service.updateUser(id, req.body);
    return ok(res, user);
  } catch {
    return fail(res, "Usuário não econtrado", 400);
  }
}

export async function remove(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isFinite(id)) {
    return fail(res, "ID inválido", 400);
  }

  try {
    await service.deleteUser(id);
    return ok(res, null, 204);
  } catch {
    return fail(res, "Usuário não encontrado", 404);
  }
}
