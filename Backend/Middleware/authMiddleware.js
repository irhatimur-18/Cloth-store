const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {
    try {
        let token;

        console.log("AUTH HEADER:", req.headers.authorization);

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];

            console.log("TOKEN:", token);
            console.log("SECRET:", process.env.JWT_SECRET);

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            req.user = decoded;

            next();
        } else {
            return res.status(401).json({
                message: "Not authorized, no token"
            });
        }
    } catch (error) {
        console.log("JWT Error:", error.message);

        return res.status(401).json({
            message: error.message
        });
    }
};

module.exports = { protect };