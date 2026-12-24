import { z } from "zod";

// Zod 4 changed its default error messages. The API contract (and the
// integration tests) expect the Zod 3 wording, so we restore it globally.

const getZod3Type = (value: unknown): string => {
  if (value === undefined) return "undefined";
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "number") return Number.isNaN(value) ? "nan" : "number";
  if (value instanceof Date) return "date";
  if (value instanceof Map) return "map";
  if (value instanceof Set) return "set";
  if (value instanceof Promise) return "promise";
  return typeof value;
};

z.config({
  customError: (issue) => {
    switch (issue.code) {
      case "invalid_type": {
        if (issue.input === undefined) return "Required";
        if (issue.expected === "int") return "Expected integer, received float";
        return `Expected ${issue.expected}, received ${getZod3Type(issue.input)}`;
      }

      case "too_small": {
        const { origin, minimum, inclusive, exact } = issue;
        if (origin === "string") {
          const rule = exact ? "exactly" : inclusive ? "at least" : "over";
          return `String must contain ${rule} ${minimum} character(s)`;
        }
        if (origin === "number" || origin === "int" || origin === "bigint") {
          const rule = exact
            ? "exactly equal to"
            : inclusive
            ? "greater than or equal to"
            : "greater than";
          return `Number must be ${rule} ${minimum}`;
        }
        if (origin === "array") {
          const rule = exact ? "exactly" : inclusive ? "at least" : "more than";
          return `Array must contain ${rule} ${minimum} element(s)`;
        }
        return undefined;
      }

      case "too_big": {
        const { origin, maximum, inclusive, exact } = issue;
        if (origin === "string") {
          const rule = exact ? "exactly" : inclusive ? "at most" : "under";
          return `String must contain ${rule} ${maximum} character(s)`;
        }
        if (origin === "number" || origin === "int" || origin === "bigint") {
          const rule = exact
            ? "exactly equal to"
            : inclusive
            ? "less than or equal to"
            : "less than";
          return `Number must be ${rule} ${maximum}`;
        }
        if (origin === "array") {
          const rule = exact ? "exactly" : inclusive ? "at most" : "less than";
          return `Array must contain ${rule} ${maximum} element(s)`;
        }
        return undefined;
      }

      case "invalid_format": {
        if (issue.format === "regex") return "Invalid";
        return `Invalid ${issue.format}`;
      }

      default:
        return undefined;
    }
  },
});
