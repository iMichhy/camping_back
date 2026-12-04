import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config();

function refresh(res, user) {
    const newToken = jwt.sign({ user }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.setHeader("New-Token", newToken);
}

export function checkToken(req, res, next) {
    const headers = req.headers["authorization"];
    const token = headers && headers.split(" ")[1];
git 
    if (!token) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decode) => {
        if (err) {
            return res.status(403).json({ error: "Token incorrect" });
        }
        req.user = decode.user;
        refresh(res, req.user);
        next();
    })
}

export default {
    refresh,
    checkToken
}