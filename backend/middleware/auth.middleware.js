import jwt from "jsonwebtoken";
export function authentication(req, res, next) {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ message: "Authorization header missing" });
    }
    if (!authHeader.startsWith("Bearer")) {
      return res
        .status(401)
        .json({ message: "Authorization must start with Bearer" });
    }
    const token = authHeader.split(" ")[1];
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token login again" });
  }
}
