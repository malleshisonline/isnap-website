import { z } from "zod";

// Usage: router.post("/", validate({ body: schema }), handler)
const validate = (schemas) => (req, res, next) => {
  for (const key of ["body", "query", "params"]) {
    if (!schemas[key]) continue;
    const result = schemas[key].safeParse(req[key]);
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: z.flattenError(result.error).fieldErrors,
      });
    }
    // req.query is a read-only getter in Express 5, so store parsed values separately
    req.validated = { ...req.validated, [key]: result.data };
  }
  next();
};

export default validate;
