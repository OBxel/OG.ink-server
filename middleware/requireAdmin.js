const requireAdmin = (req, res, next) => {
  const user = req.session.currentUser;
  if (!user) return res.status(401).json({ message: "Non connecté" });
  if (user.role !== "admin") return res.status(403).json({ message: "Accès refusé" });
  next();
};

module.exports = requireAdmin;
