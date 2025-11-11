// controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { randomUUID } = require('crypto');
const { readUsers, writeUsers } = require('../models/userModel');
const { log } = require('console');




function generateToken(payload) {
    console.log("tokengenerating")
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
}

async function  register(req, res) {
  console.log("enter")
  try {
    const { name, email, password, age } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'name, email and password are required' });
      
    }
    

    const users = await readUsers();
 
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return res.status(409).json({ message: 'Email already registered' });
  console.log("shafu")
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = {
      id: randomUUID(),
      name,
      email,
      password: hashed,
      age: age ? Number(age) : undefined,
      createdAt: new Date().toISOString()
    };
   

    users.push(user);
    await writeUsers(users);

    
    return res.status(201).json({ message: 'User registered' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function login(req, res) {
  console.log("control")
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'email and password are required' });

    const users = await readUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    console.log(user)
    if (!user) return res.status(401).json({ message: 'Invalid user' });

    const matched = await bcrypt.compare(password, user.password);
    console.log("entered password",password)
    console.log("actual password",user.password)
    console.log(matched)
    if (!matched) return res.status(401).json({ message: 'Invalid user' });

    const payload = { id: user.id, email: user.email, name: user.name };
    console.log(payload)
    const token = generateToken(payload)
      //cookiees set
    res.cookie("token", token, {
      httpOnly: true,       
      secure: false,       
      sameSite: "strict",   
      maxAge: 60 * 60 * 1000 
    });

    console.log(token)

    return res.json({ message: 'Logged in', token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function profile(req, res) {
  try {
    // authMiddleware attaches user payload to req.user
    const { email }=req.body
    const users = await readUsers();
    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ message: 'User not found' });

    
    return res.json( user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { register, login, profile };
