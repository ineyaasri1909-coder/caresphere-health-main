import jwt from "jsonwebtoken";

export default function (req, res, next) {
  const token = req.header("Authorization");

  if (!token) return res.status(401).json("Access denied");

  const verified = jwt.verify(token, process.env.JWT_SECRET);
  req.user = verified;

  next();
}