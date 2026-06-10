import * as jose from "jose-cjs";
import { getJWKS } from "../config/jwt.js";

export const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const { payload } = await jose.jwtVerify(token, getJWKS());
    req.user = payload;
    next();
  } catch (error) {
    if (error.message?.includes("CLIENT_URL")) {
      return next(error);
    }

    return res.status(403).json({ message: "Forbidden" });
  }
};
