import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";

const checkRequestBodyData =
  (schema: ZodType) =>
  (request: Request, _response: Response, next: NextFunction) => {
    const validatedData = schema.parse(request.body ?? {});
    request.body = validatedData;
    return next();
  };

export default checkRequestBodyData;