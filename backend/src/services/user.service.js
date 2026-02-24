import { prisma } from "../config/prisma.js";

export function mapToApi(user) {
  return {
    id: user.id,
    name: user.name,
    lastName: user.lastName,
    email: user.email,
    birthDate: user.birthDate,
    phone: user.phone,
    isNew: user.isNew,
    address: {
      city: user.city,
      state: user.state,
    },
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export async function listUsers() {
  const users = await prisma.user.findMany({
    orderBy: { id: "asc" },
  });
  return users.map(mapToApi);
}

export async function createUser(data) {
  const created = await prisma.user.create({
    data: {
      name: data.name,
      lastName: data.lastName,
      email: data.email,
      birthDate: data.birthDate,
      phone: data.phone,
      password: data.password,
      isNew: data.isNew ?? false,
      city: data.address.city,
      state: data.address.state,
    },
  });

  return mapToApi(created);
}

export async function updateUser(id, data) {
  const updated = await prisma.user.update({
    where: { id },
    data: {
      ...(data.name && { name: data.name }),
      ...(data.lastName && { lastName: data.lastName }),
      ...(data.email && { email: data.email }),
      ...(data.birthDate && { birthDate: data.birthDate }),
      ...(data.phone && { phone: data.phone }),
      ...(data.password && { password: data.password }),
      ...(data.isNew !== undefined && { isNew: data.isNew }),
      ...(data.address?.city && { city: data.address.city }),
      ...(data.address?.state && { state: data.address.state }),
    },
  });
  return mapToApi(updated);
}

export async function deleteUser(id) {
  await prisma.user.delete({ where: { id } });
}
