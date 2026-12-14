const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const bcrypt = require("bcrypt");
const { User } = require('../models');

passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await User.scope(null).findOne({ where: { username } });
        if (!user) return done(null, false, { message: "อีเมลไม่ถูกต้อง" });
  
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword)
          return done(null, false, { message: "รหัสผ่านไม่ถูกต้อง" });
  
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    })
  );
  
  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    passport.use(new GoogleStrategy({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL || "http://localhost:3000/auth/google/callback"
    },
    async function(accessToken, refreshToken, profile, done) {
      try {
        let user = await User.findOne({ where: { googleId: profile.id } });
        if (!user) {
          user = await User.create({
            googleId: profile.id,
            username: profile.displayName,
            display_name: profile.displayName,
            picture: "file-1729787623224.jpg"
          });
        }
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }));
  }
  
  passport.serializeUser((user, done) => {
    done(null, user._id);
  });
  
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findByPk(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
  
  module.exports = passport;
