const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

    const authHeader =
        req.header("Authorization");

    if (!authHeader) {

        return res.status(401).json({
            message: "No Token"
        });

    }

    try {

        const token =
            authHeader.replace(
                "Bearer ",
                ""
            );

        const verified =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );

        req.user = verified;   //req.user me id and other stuff hai...expense controller me mai req.user.id use kr rha hu 

        next();

    }

    catch (error) {

        res.status(401).json({
            message:
            "Invalid Token"
        });

    }

};

module.exports = auth;