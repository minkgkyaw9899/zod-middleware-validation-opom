import type { Request, Response } from "express";
import type { NameBodySchema, IdParamSchema, NameQuerySchema } from "../schema";

const getNameByBody = (
  req: Request<unknown, unknown, NameBodySchema>,
  res: Response,
) => {
  const name = req.body.name;

  return res.status(200).json({
    status: "success",
    message: "Name retrieved successfully",
    data: {
      name,
    },
  });
};

const getIdByParam = (req: Request<IdParamSchema>, res: Response) => {
  const id = Number(req.params.id);

  return res.status(200).json({
    status: "success",
    message: "Id retrieved successfully",
    data: {
      id,
    },
  });
};

const getNameByQuery = (
  req: Request<unknown, unknown, unknown, NameQuerySchema>,
  res: Response,
) => {
  const name = req.query.name;

  return res.status(200).json({
    status: "success",
    message: "Name retrieved successfully",
    data: {
      name,
    },
  });
};

export { getNameByBody, getIdByParam, getNameByQuery };
