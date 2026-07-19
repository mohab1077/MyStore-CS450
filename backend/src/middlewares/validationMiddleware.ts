import { Request, Response, NextFunction } from "express";
import { z } from "zod";

type RequestValidationData = {
  body?: any;
  params?: any;
  query?: any;
};

export const validate =
  (schema: z.ZodType<RequestValidationData>) =>
    (req: Request, res: Response, next: NextFunction) => {
      const result = schema.safeParse({
        body: req.body,
        params: req.params,
        query: req.query,
      });

      if (!result.success) {
        const error = result.error.issues[0];

        return res.status(400).json(error.message);
      }

      if (result.data.body !== undefined) {
        req.body = result.data.body;
      }

      next();
    };