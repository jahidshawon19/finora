import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import auth from '../middleware/auth.js';
const router = Router();
const tokenFor = user => jwt.sign({ userId: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: '7d' });
const safeUser = user => ({ id: user._id, name: user.name, email: user.email, monthlyIncome: user.monthlyIncome, currency: user.currency });
router.post('/register', [body('name').trim().isLength({min:2,max:80}), body('email').isEmail().normalizeEmail(), body('password').isLength({min:8,max:128})], async (req,res,next) => {
 try { const errors=validationResult(req); if(!errors.isEmpty()) return res.status(400).json({message:'Enter a name, valid email, and password with at least 8 characters.'});
  const {name,email,password}=req.body; if(await User.findOne({email})) return res.status(409).json({message:'An account with this email already exists.'});
  const user=await User.create({name,email,passwordHash:await bcrypt.hash(password,12)}); res.status(201).json({token:tokenFor(user),user:safeUser(user)});
 } catch(e){next(e)}
});
router.post('/login', async(req,res,next)=>{try{const email=String(req.body.email||'').toLowerCase().trim();const user=await User.findOne({email});if(!user||!(await bcrypt.compare(String(req.body.password||''),user.passwordHash)))return res.status(401).json({message:'Email or password is incorrect.'});res.json({token:tokenFor(user),user:safeUser(user)});}catch(e){next(e)}});
router.get('/me',auth,async(req,res,next)=>{try{const user=await User.findById(req.userId).select('-passwordHash');if(!user)return res.status(404).json({message:'Account not found.'});res.json({user:safeUser(user)});}catch(e){next(e)}});
router.patch('/me',auth,async(req,res,next)=>{try{const updates={};if(typeof req.body.name==='string'&&req.body.name.trim())updates.name=req.body.name.trim().slice(0,80);if(Number.isFinite(Number(req.body.monthlyIncome))&&Number(req.body.monthlyIncome)>=0)updates.monthlyIncome=Number(req.body.monthlyIncome);const user=await User.findByIdAndUpdate(req.userId,updates,{new:true,runValidators:true});res.json({user:safeUser(user)});}catch(e){next(e)}});
export default router;
