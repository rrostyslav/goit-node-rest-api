import { ExtractJwt } from "passport-jwt";

import HttpError from "../helpers/HttpError.js";
import passport from "../config/passport.js";

const extractToken = ExtractJwt.fromAuthHeaderAsBearerToken();

const authenticate = (req, res, next) => {
  passport.authenticate("jwt", { session: false }, (error, user) => {
    if (error || !user) {
      return next(HttpError(401, "Not authorized"));
    }

    const token = extractToken(req);

    if (!token || user.token !== token) {
      return next(HttpError(401, "Not authorized"));
    }

    req.user = user;
    return next();
  })(req, res, next);
};

export default authenticate;
