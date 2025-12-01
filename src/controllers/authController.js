const db = require('../models');
const bcrypt = require('bcrypt');
const { generateToken } = require('../utils/token');

const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);
const User = db.User;

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ error: 'Email already in use' });

    const hashed = await bcrypt.hash(password, saltRounds);
    const user = await User.create({ name, email, password: hashed });

    const token = generateToken(user);
    const userData = { id: user.id, name: user.name, email: user.email };

    return res.status(201).json({ user: userData, token });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    const token = generateToken(user);
    const userData = { id: user.id, name: user.name, email: user.email };

    return res.json({ user: userData, token });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
