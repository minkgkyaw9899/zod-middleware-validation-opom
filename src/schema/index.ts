import z from "zod";

const nameBodySchema = z.object({
  body: z.object({
    name: z.string().min(3, "Name must be at least 3 characters long"),
  }),
});

const idSchema = z.object({
  params: z.object({
    id: z.string().refine((val) => !Number.isNaN(Number(val)), {
      message: "id must be a valid number",
    }),
  }),
});

const nameQuerySchema = z.object({
  query: z.object({
    name: z.string(),
  }),
});

const headerSchema = z.object({
  headers: z.object({
    "x-api-key": z.string(),
  }),
});

type NameBodySchema = z.infer<typeof nameBodySchema>["body"];
type IdParamSchema = z.infer<typeof idSchema>["params"];
type NameQuerySchema = z.infer<typeof nameQuerySchema>["query"];
type HeaderSchema = z.infer<typeof headerSchema>["headers"];

export { nameBodySchema, idSchema, nameQuerySchema, headerSchema };

export type { NameBodySchema, IdParamSchema, NameQuerySchema, HeaderSchema };
