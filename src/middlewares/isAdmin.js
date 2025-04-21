export const isAdmin = (req, res, next) => {
  const adminEmail = "adminprueba@gmail.com"; // tu email de admin
    if (req.user.email !== adminEmail) {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }
    next();
  };
  