# Troubleshooting & FAQ Guide

## 🔧 Common Issues & Solutions

### MongoDB Connection Issues

#### Issue: "MongooseError: Cannot connect to MongoDB"

**Causes:**
- MongoDB service not running
- Wrong connection string in .env
- Wrong port number
- Network connectivity issue

**Solutions:**
```bash
# Windows: Start MongoDB
mongod

# macOS: Start with Homebrew
brew services start mongodb-community

# Linux: Start with systemctl
sudo systemctl start mongod

# Verify MongoDB is running
mongo --version  # Check MongoDB CLI
```

**Check .env file:**
```env
MONGODB_URI=mongodb://localhost:27017/secure-profile-db
```

---

### Port Already in Use

#### Issue: "Port 5000 (or 3000) is already in use"

**Solution 1: Change the port**
```bash
# In backend/.env
PORT=5001
```

**Solution 2: Kill the process using the port**
```bash
# Windows - Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

---

### Dependencies Installation Failures

#### Issue: "npm install fails with permissions error"

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install

# If still failing, use sudo (macOS/Linux only)
sudo npm install
```

#### Issue: "Module not found" errors

**Solution:**
```bash
# Reinstall all dependencies
rm -rf node_modules
npm install
```

---

### JWT Token Issues

#### Issue: "Invalid token" error when accessing profile

**Causes:**
- Token expired (default 1 hour)
- Corrupted token in localStorage
- Wrong JWT_SECRET in .env

**Solutions:**
```bash
# 1. Login again to get new token
# 2. Clear browser localStorage
# Open DevTools > Application > localStorage > Clear All
# 3. Verify JWT_SECRET is set correctly in .env
```

#### Issue: "Token has expired"

**Solution:**
- Token expires after 1 hour by default
- Login again to get new token
- To extend expiration time, update in backend/.env:
```env
JWT_EXPIRATION=8h  # Change from default 1h
```

---

### Encryption Issues

#### Issue: "Decryption failed" error on profile page

**Causes:**
- ENCRYPTION_KEY changed in .env
- Corrupted encrypted data in database
- Wrong encryption key

**Solutions:**
```bash
# Verify ENCRYPTION_KEY hasn't changed
# Both encryption and decryption use same key

# If key was changed, decrypt data with old key and re-encrypt with new key
# Or delete user from database and register again
```

#### Issue: "Encryption key must be at least 32 characters"

**Solution:**
```bash
# Update .env with proper key
ENCRYPTION_KEY=your-super-secret-encryption-key-at-least-32-chars
```

---

### CORS Issues

#### Issue: "CORS policy: No 'Access-Control-Allow-Origin' header"

**Causes:**
- Backend not running
- Frontend making request to wrong URL
- Proxy configuration issue

**Solutions:**
```bash
# 1. Ensure backend is running
# 2. Check frontend proxy in package.json
{
  "proxy": "http://localhost:5000"
}

# 3. Verify API calls use correct base URL
# In authService.js, REACT_APP_API_URL should point to backend
```

---

### Frontend Issues

#### Issue: "Blank page on http://localhost:3000"

**Causes:**
- React build failed
- Missing dependencies
- Port 3000 in use by another service

**Solutions:**
```bash
# 1. Check terminal for build errors
# 2. Reinstall dependencies
cd frontend
rm -rf node_modules
npm install
npm start

# 3. If port 3000 in use, it will prompt for another port
```

#### Issue: "Cannot find module 'react-router-dom'"

**Solution:**
```bash
cd frontend
npm install react-router-dom
```

---

### API Issues

#### Issue: "Cannot POST /api/auth/register - 404 error"

**Causes:**
- Backend server not running
- Wrong API URL
- Typo in route path

**Solutions:**
```bash
# 1. Verify backend is running
# 2. Check if server logs show routes loaded
# 3. Test with curl
curl http://localhost:5000/health
```

#### Issue: "Invalid email or password" on login

**Causes:**
- Wrong credentials entered
- User doesn't exist
- Database connection failed

**Solutions:**
- Double-check email and password
- Ensure user was registered successfully
- Check database connection

---

## ❓ Frequently Asked Questions

### Q: How do I reset my password?
**A:** Currently, the system doesn't have a password reset feature. You need to:
1. Register a new account with different email
2. Or delete user record from MongoDB and re-register

### Q: How long does the JWT token last?
**A:** Default is 1 hour. Change it in backend/.env:
```env
JWT_EXPIRATION=24h
```

### Q: Is the Aadhaar number actually encrypted?
**A:** Yes! It's encrypted with AES-256-CBC before storing in MongoDB. Check encryption.js for implementation details.

### Q: Can I see the encrypted Aadhaar in database?
**A:** Yes, it's in the `aadhaarNumber` field but encrypted. Only the application can decrypt it.

### Q: How do I run tests?
**A:** 
```bash
cd backend
npm test
```

### Q: Can I use this in production?
**A:** Yes, but make sure to:
- Change JWT_SECRET to strong random value
- Change ENCRYPTION_KEY to strong random value
- Use HTTPS
- Use production MongoDB
- Enable additional security measures

### Q: What if I forget the JWT_SECRET or ENCRYPTION_KEY?
**A:** All existing tokens and encrypted data will become invalid. You'll need to:
- Update .env with same keys
- Or reset database and users will need to re-register

### Q: How do I add more users?
**A:** Use the registration endpoint with different email addresses.

### Q: Can I change user's Aadhaar after registration?
**A:** Not in current implementation. You'd need to:
1. Add an update endpoint
2. Re-encrypt the new Aadhaar
3. Update database

### Q: Is the password visible in database?
**A:** No! Passwords are hashed with bcrypt and cannot be recovered.

### Q: What if registration fails with "email already exists"?
**A:** The email is already registered in database. Use different email.

### Q: How do I logout?
**A:** Click the "Logout" button on profile page or clear localStorage:
```javascript
localStorage.removeItem('authToken');
```

### Q: Why is my frontend making requests to wrong backend?
**A:** Check the proxy setting in frontend/package.json and REACT_APP_API_URL in authService.js

### Q: How do I debug API calls?
**A:** 
- Check browser DevTools > Network tab
- Check backend console for logs
- Use curl to test endpoints directly

### Q: Can I use MongoDB Atlas (cloud)?
**A:** Yes! Update MONGODB_URI in .env:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/secure-profile-db
```

### Q: What should I do before deploying to production?
**A:** See "Deployment Considerations" section in README.md

---

## 🐛 Debug Mode

### Enable Console Logging

**Backend:**
```javascript
// Add to server.js
console.log('Request received:', req.method, req.path);
```

**Frontend:**
```javascript
// Add to authService.js
console.log('API call:', method, url, data);
```

### Check Token Content

**In browser console:**
```javascript
// Decode token to see its contents
const token = localStorage.getItem('authToken');
const parts = token.split('.');
const payload = JSON.parse(atob(parts[1]));
console.log(payload); // Shows userId, email, expiration, etc.
```

### Test MongoDB directly

```bash
# Connect to MongoDB
mongo

# In MongoDB shell
db.users.find()  # See all users
db.users.findOne({email: "john@example.com"})  # See specific user
db.users.deleteOne({email: "john@example.com"})  # Delete user
```

---

## 📊 Performance Tips

### Speed Up Development
```bash
# Run only backend or frontend without watching other
npm start  # Just for that directory
```

### Check Database Performance
```javascript
// In MongoDB
db.collection.aggregate([{ $group: { _id: null, count: { $sum: 1 } } }])
```

### Monitor Memory Usage
```bash
# Node.js memory monitoring
node --max-old-space-size=4096 server.js
```

---

## 🔐 Security Checklist

Before deploying:
- [ ] Change JWT_SECRET to strong random value
- [ ] Change ENCRYPTION_KEY to strong random value
- [ ] Enable HTTPS
- [ ] Set NODE_ENV=production
- [ ] Use httpOnly cookies (not localStorage)
- [ ] Enable rate limiting
- [ ] Enable CORS restrictions
- [ ] Set up proper logging
- [ ] Use environment variables (not hardcoded values)
- [ ] Regular backups of database

---

## 📞 Getting Help

1. **Check logs**: 
   - Backend: Check terminal where npm start runs
   - Frontend: Check browser console (F12)

2. **Review code comments**: All files have detailed comments

3. **Check API_REFERENCE.json**: Comprehensive API documentation

4. **Read README.md**: Detailed project documentation

5. **Review test files**: Good examples of how functions work

---

## 🆘 Emergency Procedures

### Reset Everything
```bash
# Backend
cd backend
rm -rf node_modules
npm install
rm .env  # Delete .env
cp .env.example .env
# Update .env with correct values

# Frontend
cd frontend
rm -rf node_modules
npm install

# MongoDB
# Delete database in MongoDB (careful!)
use secure-profile-db
db.dropDatabase()
```

### Restore from Backup
```bash
# If you have MongoDB backup
mongorestore --uri "mongodb://localhost:27017" --archive="backup.archive"
```

---

Good luck! If you encounter issues not listed here, review the source code comments and test files for examples.
