const jwt = require("jsonwebtoken");
const User = require("../models/User");

const SECRET = "supersecreto123";

module.exports = async function authMiddleware(req, res, next) {
    try {
        const header = req.headers.authorization;

        if (!header) {
            return res.status(401).json({ error: "Token requerido" });
        }

        const token = header.split(" ")[1];
        if (!token) {
            return res.status(401).json({ error: "Token inválido" });
        }

        const decoded = jwt.verify(token, SECRET);

        const user = await User.findByPk(decoded.id);

        if (!user) {
            return res.status(401).json({ error: "Usuario no encontrado" });
        }

        req.user = user; // guardamos el usuario en la request
        next();

    } catch (err) {
        return res.status(401).json({ error: "Token inválido o expirado" });
    }
};
