import * as erl from "express-rate-limit";

const rateLimit = (erl as any).rateLimit ?? (erl as any).default;

export const forgotPasswordLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: 20,
  message: { message: "Too many requests. Try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});