// models/userModel.js
const fs = require('fs').promises;

const path = require('path');

const USERS_FILE = path.join(__dirname, '..', 'data', 'users.json');

async function readUsers() {
  try {
    const raw = await fs.readFile(USERS_FILE, 'utf8');
    
    
    return JSON.parse(raw || '[]');
    
  } catch (err) {
    if (err.code === 'ENOENT') {
      await fs.writeFile(USERS_FILE, '[]', 'utf8');
      return [];
    }
    throw err;
  }
}

async function writeUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

module.exports = { readUsers, writeUsers };
