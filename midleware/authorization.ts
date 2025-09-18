import type { ServerResponse } from "http";
import type { AuthenticateRequest } from "./authentication";
import type { User } from "../models";

export const authorizeRoles = (...roles: string[]) => {
  return async (
    req: AuthenticateRequest,
    res: ServerResponse
  ): Promise<boolean> => {
    const userRole = (req.user as User).role;

    if (!userRole || !roles.includes(userRole)) {
      res.statusCode = 403;
      res.end(JSON.stringify({ message: "Forbidden" }));
      return false;
    }
    return true;
  };
};
