import passport from "passport";
import { ExtractJwt, Strategy as JwtStrategy } from "passport-jwt";

import "./env.js";
import User from "../models/User.js";

const JWT_SECRET = process.env.JWT_SECRET ?? "secret-key";

passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: JWT_SECRET,
    },
    async (payload, done) => {
      try {
        const user = await User.findByPk(payload.id);

        if (!user) {
          return done(null, false);
        }

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  )
);

export default passport;
