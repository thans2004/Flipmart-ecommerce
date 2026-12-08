import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { createToken, publicUser } from '../utils/token.js';

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email already registered' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
    res.status(201).json({ token: createToken(user._id), user: publicUser(user) });
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'Invalid email or password' });
    res.json({ token: createToken(user._id), user: publicUser(user) });
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function me(req, res) { res.json({ user: publicUser(req.user) }); }
