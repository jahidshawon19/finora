import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Transaction from '../models/Transaction.js';
import auth from '../middleware/auth.js';
const router=Router();router.use(auth);
router.get('/',async(req,res,next)=>{try{const filter={user:req.userId};if(req.query.from||req.query.to){filter.date={};if(req.query.from)filter.date.$gte=new Date(`${req.query.from}T00:00:00`);if(req.query.to)filter.date.$lt=new Date(new Date(`${req.query.to}T00:00:00`).getTime()+86400000);}if(['income','expense'].includes(req.query.type))filter.type=req.query.type;const docs=await Transaction.find(filter).sort({date:-1,createdAt:-1}).limit(2000);res.json({transactions:docs});}catch(e){next(e)}});
router.post('/',[body('type').isIn(['income','expense']),body('amount').isFloat({gt:0}),body('category').trim().isLength({min:1,max:60}),body('date').isISO8601()],async(req,res,next)=>{try{const errors=validationResult(req);if(!errors.isEmpty())return res.status(400).json({message:'Check the amount, category, type, and date.'});const transaction=await Transaction.create({user:req.userId,type:req.body.type,amount:Number(req.body.amount),category:req.body.category.trim(),description:String(req.body.description||'').trim().slice(0,180),date:new Date(`${req.body.date}T12:00:00`)});res.status(201).json({transaction});}catch(e){next(e)}});
router.delete('/:id',async(req,res,next)=>{try{const result=await Transaction.findOneAndDelete({_id:req.params.id,user:req.userId});if(!result)return res.status(404).json({message:'Transaction not found.'});res.json({message:'Transaction deleted.'});}catch(e){next(e)}});
export default router;
