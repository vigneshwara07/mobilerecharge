
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vividcharge')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Models
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  walletBalance: { type: Number, default: 5000 },
  isAdmin: { type: Boolean, default: false },
});

const RechargeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  planId: String,
  amount: Number,
  operator: String,
  mobileNumber: String,
  status: { type: String, default: 'Success' },
  createdAt: { type: Date, default: Date.now }
});

const PlanSchema = new mongoose.Schema({
  operator: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  data: { type: String, required: true },
  validity: { type: String, required: true },
  benefits: { type: String, required: true },
  isBestSeller: { type: Boolean, default: false },
});

const User = mongoose.model('User', UserSchema);
const Recharge = mongoose.model('Recharge', RechargeSchema);
const Plan = mongoose.model('Plan', PlanSchema);

// Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, mobile, password: hashedPassword });
    await newUser.save();
    
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET || 'secret');
    res.status(201).json({ token, user: { id: newUser._id, name, email, mobile, walletBalance: newUser.walletBalance } });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { identifier, password } = req.body;
    const user = await User.findOne({ $or: [{ email: identifier }, { mobile: identifier }] });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret');
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, mobile: user.mobile, walletBalance: user.walletBalance } });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get('/api/user', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.post('/api/recharge', authenticateToken, async (req, res) => {
  const { planId, amount, operator, mobileNumber } = req.body;
  try {
    const user = await User.findById(req.user.id);
    if (!user || user.walletBalance < amount) throw new Error('Insufficient funds');

    user.walletBalance -= amount;
    await user.save();

    const newRecharge = new Recharge({ userId: user._id, planId, amount, operator, mobileNumber });
    await newRecharge.save();

    res.status(201).json({ ...newRecharge.toObject(), newBalance: user.walletBalance });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get('/api/history', authenticateToken, async (req, res) => {
  try {
    const history = await Recharge.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin routes
const requireAdmin = (req, res, next) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: 'Admin access required' });
  next();
};

app.post('/api/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, isAdmin: true });
    if (!user) return res.status(401).json({ message: 'Invalid admin credentials' });
    
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) return res.status(401).json({ message: 'Invalid admin credentials' });
    
    const token = jwt.sign({ userId: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET || 'secret');
    res.json({ user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create admin user (for demo purposes)
app.post('/api/admin/create', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = new User({ name, email, mobile: '0000000000', password: hashedPassword, isAdmin: true });
    await admin.save();
    res.status(201).json({ message: 'Admin created' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get('/api/admin/recharges', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const recharges = await Recharge.find().populate('userId', 'name email mobile').sort({ createdAt: -1 });
    res.json(recharges);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/plans', async (req, res) => {
  try {
    const plans = await Plan.find();
    res.json(plans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/admin/plans', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const plan = new Plan(req.body);
    await plan.save();
    res.status(201).json(plan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put('/api/admin/plans/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!plan) return res.status(404).json({ message: 'Plan not found' });
    res.json(plan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete('/api/admin/plans/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const plan = await Plan.findByIdAndDelete(req.params.id);
    if (!plan) return res.status(404).json({ message: 'Plan not found' });
    res.json({ message: 'Plan deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
