# Quick Setup Guide 🚀

## Step 1: Install Node.js

### Option A: Download from Official Website (Recommended)
1. Go to [https://nodejs.org/](https://nodejs.org/)
2. Download the LTS version (Long Term Support)
3. Run the installer and follow the instructions
4. Restart your terminal

### Option B: Install Homebrew First (Advanced)
```bash
# Install Homebrew (package manager for macOS)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Then install Node.js
brew install node
```

## Step 2: Verify Installation
Open Terminal and run:
```bash
node --version
npm --version
```
You should see version numbers (like v18.17.0 and 9.6.7)

## Step 3: Install Project Dependencies
```bash
cd /Users/faisalmansuri/Desktop/Mindful_Dhikr_App
npm install
```

## Step 4: Start the App
```bash
npm run dev
```

## Step 5: Open in Browser
- Go to `http://localhost:3000`
- Try it on your phone by using the same network and visiting your computer's IP address

## 📱 Mobile Testing
For the best experience:
1. Open Chrome DevTools (F12)
2. Click the mobile device icon (📱)
3. Select iPhone or Android device
4. Test the touch interactions

## ✅ What You Should See
1. **Dhikr Selection:** Beautiful cards with Arabic text
2. **Quantity Selection:** Number input with suggested amounts
3. **Breathing Session:** Animated circle with breathing guidance
4. **Smooth Navigation:** Clean flow between screens

## 🔧 Troubleshooting

### "npm command not found"
- Node.js isn't installed properly
- Restart your terminal after installation
- Try the official installer from nodejs.org

### "Permission denied" errors
```bash
sudo npm install
```

### Port 3000 already in use
```bash
npm run dev -- --port 3001
```

### Arabic text not displaying
- Check internet connection (Google Fonts)
- Clear browser cache
- Try a different browser

## 🎯 Next Steps After Setup
Once running, test these features:
- ✅ Select different dhikr options
- ✅ Try different quantities (33, 99, 100)
- ✅ Start a breathing session
- ✅ Test pause/resume functionality
- ✅ Complete a short session (try 3-5 repetitions)
- ✅ Test on mobile device

## 🚀 Ready for Phase 2?
Once everything works perfectly, you can move to Phase 2 to add:
- Audio recitation system
- Accessibility text options
- Mid-session settings panel
- Pause/resume improvements

---
**Need Help?** The app includes detailed comments explaining every React concept used!

