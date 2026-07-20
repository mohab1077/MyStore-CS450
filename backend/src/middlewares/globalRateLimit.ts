import * as erl from "express-rate-limit";
const rateLimit = (erl as any).rateLimit ?? (erl as any).default;

export const perSecondLimiter = rateLimit({
  windowMs: 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { status: 429, msg: "Too many requests per second." }
});

export const perMinuteLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
  message: { status: 429, msg: "Too many requests per minute." }
});

export const perHourLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 13000,
  standardHeaders: true,
  legacyHeaders: false,
  message: { status: 429, msg: "Too many requests per hour." }
});

export const perDayLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: 45000,
  standardHeaders: true,
  legacyHeaders: false,
  message: { status: 429, msg: "Too many requests per day." }
});