import { fail } from "../utils/response.js";

export function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return fail(res, "Dados Inválios", 400);
    }

    req.body = result.data;
    next();
  };
}
