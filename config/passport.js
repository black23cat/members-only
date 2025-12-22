const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const queries = require('../lib/queries');
const comparePassword =
  require('../validators/passwordService').comparePassword;

const verifyCallback = async (username, password, done) => {
  try {
    const user = await queries.findUser(username);
    if (!user) {
      return done(null, false, { message: 'Incorrect username' });
    }
    const match = await comparePassword(password, user.password);
    if (!match) {
      return done(null, false, { message: 'Incorrect Password' });
    }
    return done(null, user);
  } catch (err) {
    return done(err);
  }
};

passport.use(new LocalStrategy(verifyCallback));

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await queries.findUserById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});
