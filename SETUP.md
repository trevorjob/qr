# 🚀 Quick Setup Guide

## ⚠️ Node.js Not Detected

Node.js and npm are not currently available in your PATH. You'll need to install them to run this project.

---

## Step 1: Install Node.js

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Download the **LTS version** (recommended)
   - Current LTS: Node.js 20.x

2. **Run the installer:**
   - Double-click the downloaded `.msi` file
   - Follow the installation wizard
   - ✅ Make sure "Add to PATH" is checked
   - Click "Install"

3. **Verify installation:**
   - Open a **NEW** PowerShell/Command Prompt window
   - Run these commands:
   ```powershell
   node --version   # Should show: v20.x.x
   npm --version    # Should show: 10.x.x
   ```

   > [!IMPORTANT]
   > You MUST open a new terminal window after installing Node.js for the PATH changes to take effect.

---

## Step 2: Install Project Dependencies

Once Node.js is installed:

```powershell
# Navigate to the project directory
cd c:\Users\cheny\Documents\qr

# Install all dependencies
npm install
```

This will install:
- `qr-code-styling` - QR code generation library
- `react` + `react-dom` - UI framework
- `tailwindcss` - CSS framework
- `lucide-react` - Icon library
- `vite` - Build tool
- All other dependencies

**Expected output:**
```
added 234 packages in 15s
```

---

## Step 3: Start the Development Server

```powershell
npm run dev
```

**Expected output:**
```
  VITE v5.0.8  ready in 523 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

---

## Step 4: Open in Browser

1. Open your browser (Chrome, Firefox, Edge)
2. Navigate to: `http://localhost:5173`
3. You should see the QR Code Generator!

---

## 📱 Using the App

### Generate Your First QR Code

1. **Enter a URL:** Type any URL in the input field (e.g., `https://google.com`)
2. **Choose a style:** Click one of the three presets
   - Classic Light (dark dots, white background)
   - Dark Mode (white dots, dark background)
   - Gradient Brand (purple-pink gradient)
3. **Upload a logo (optional):** Click "Upload Logo" and select an image
4. **Download:** Click "SVG" or "PNG" to download your QR code

### Test Scannability

1. Download the PNG version
2. Open on your computer screen
3. Scan with your phone's camera app
4. Verify it opens the correct URL

---

## 🛠️ Troubleshooting

### "npm is not recognized"

**Solution:** Node.js is not installed or not in PATH.
- Reinstall Node.js from nodejs.org
- Make sure "Add to PATH" is checked during installation
- Open a **new** terminal window after installation

### Port 5173 already in use

**Solution:** Another app is using that port.
```powershell
# Stop the conflicting process or use a different port
npm run dev -- --port 3000
```

### Module not found errors

**Solution:** Dependencies not installed.
```powershell
# Delete node_modules and reinstall
rm -r node_modules
npm install
```

### Blank screen in browser

**Solution:** Check browser console (F12) for errors.
- Make sure you're on `http://localhost:5173` (not HTTPS)
- Try a hard refresh: Ctrl+Shift+R
- Check terminal for build errors

---

## 🎯 Quick Reference

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies (first time only) |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 📚 Additional Resources

- **Full documentation:** See [README.md](file:///c:/Users/cheny/Documents/qr/README.md)
- **Implementation walkthrough:** See walkthrough.md in artifacts
- **Node.js documentation:** https://nodejs.org/docs/
- **Vite documentation:** https://vitejs.dev/

---

## ✅ Checklist

- [ ] Install Node.js from nodejs.org
- [ ] Open a new terminal window
- [ ] Verify `node --version` works
- [ ] Navigate to `c:\Users\cheny\Documents\qr`
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open `http://localhost:5173` in browser
- [ ] Generate a QR code
- [ ] Test scanning with your phone

---

**Once you see the app running in your browser, you're ready to go! 🎉**
