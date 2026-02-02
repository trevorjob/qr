# QR Code Generator

A production-ready QR Code Generator built with React, TypeScript, and Tailwind CSS. Create beautiful, scannable QR codes with custom styles, gradients, and logos.

![QR Code Generator](https://img.shields.io/badge/React-18.2-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.3-blue)

## ✨ Features

- 🎨 **Three Beautiful Presets**: Classic Light, Dark Mode, and Gradient Brand
- 🔄 **Live Preview**: See changes instantly as you modify settings
- 🖼️ **Logo Support**: Upload custom logos with safe padding for scannability
- 📥 **Multiple Export Formats**: Download as SVG or PNG
- 🎯 **High Error Correction**: Level H (30%) allows for logo embedding
- 💅 **Premium UI**: Glassmorphism effects and smooth animations
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- ✅ **100% Scannable**: All QR codes guaranteed to work

## 🚀 Quick Start

### Prerequisites

Make sure you have Node.js (v16+) and npm installed:

```bash
node --version
npm --version
```

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Start development server:**

```bash
npm run dev
```

3. **Open in browser:**

Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## 🎨 Available Presets

### 1. Classic Light
- White background
- Dark rounded dots (#1a1a1a)
- Extra-rounded corner squares
- Perfect for professional documents

### 2. Dark Mode
- Dark background (#0a0a0a)
- White rounded dots
- Modern glassmorphism feel
- Great for dark-themed websites

### 3. Gradient Brand
- Purple to pink gradient (linear)
- Dot-style modules
- Eye-catching design
- Ideal for marketing materials

## 📁 Project Structure

```
qr/
├── src/
│   ├── components/
│   │   ├── QRGenerator.tsx      # Main container component
│   │   ├── ControlPanel.tsx     # Left panel with controls
│   │   ├── QRPreview.tsx        # Right panel with QR preview
│   │   └── PresetCard.tsx       # Reusable preset selector card
│   ├── config/
│   │   └── presets.ts           # QR style presets configuration
│   ├── types/
│   │   └── qr.types.ts          # TypeScript type definitions
│   ├── App.tsx                  # App entry point
│   ├── main.tsx                 # React entry point
│   ├── index.css                # Global styles + Tailwind
│   └── qr-code-styling.d.ts     # Type declarations for library
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── vite.config.ts               # Vite configuration
```

## 🔧 How It Works

### QR Instance Management

The QR code is generated using the `qr-code-styling` library with proper React lifecycle management:

```typescript
const qrRef = useRef<QRCodeStyling | null>(null);
const containerRef = useRef<HTMLDivElement>(null);

// Initialize once
useEffect(() => {
  qrRef.current = new QRCodeStyling(options);
  qrRef.current.append(containerRef.current);
}, []);

// Update dynamically
useEffect(() => {
  qrRef.current?.update(options);
}, [url, preset, logo]);
```

**Key principles:**
- QR instance is created once and stored in a ref
- Updates use the `.update()` method (not re-creation)
- This ensures smooth performance and prevents memory leaks

### Preset Structure

Each preset is a complete configuration object:

```typescript
interface QRPreset {
  id: string;
  name: string;
  description: string;
  options: {
    width: 300;
    height: 300;
    data: string; // URL to encode
    qrOptions: {
      errorCorrectionLevel: 'H'; // High error correction
    };
    dotsOptions: {
      color?: string;
      gradient?: GradientOptions;
      type: 'rounded' | 'dots' | 'square' | ...;
    };
    cornersSquareOptions: { /* ... */ };
    cornersDotOptions: { /* ... */ };
    backgroundOptions: { /* ... */ };
    imageOptions: {
      hideBackgroundDots: true;
      imageSize: 0.4; // 40% of QR size
      margin: 8; // Safe padding
    };
  };
}
```

## ➕ Adding New Presets

To add a new preset, edit `src/config/presets.ts`:

```typescript
{
  id: 'my-custom-preset',
  name: 'My Custom Preset',
  description: 'Description here',
  options: {
    width: 300,
    height: 300,
    data: 'https://example.com',
    margin: 10,
    qrOptions: {
      errorCorrectionLevel: 'H',
    },
    dotsOptions: {
      color: '#FF5733',
      type: 'rounded',
    },
    // ... other options
  },
}
```

Then update the `getPresetColor()` function in `ControlPanel.tsx` for the preview color.

## 🌐 Backend Integration

While this is a frontend-only implementation, you can extend it with backend generation:

### Option 1: Server-Side Rendering

```typescript
// Backend (Node.js + Express)
import QRCodeStyling from 'qr-code-styling-node';

app.post('/api/generate-qr', async (req, res) => {
  const { url, preset } = req.body;
  
  const qr = new QRCodeStyling(preset.options);
  qr.update({ data: url });
  
  const buffer = await qr.getRawData('png');
  res.set('Content-Type', 'image/png');
  res.send(buffer);
});
```

### Option 2: Database Storage

```typescript
// Save generated QR configurations
interface SavedQR {
  id: string;
  url: string;
  presetId: string;
  logoUrl?: string;
  createdAt: Date;
}

// API endpoints
POST /api/qr/save      // Save QR configuration
GET  /api/qr/:id       // Retrieve QR configuration
GET  /api/qr/:id/image // Get generated image
```

### Option 3: CDN Integration

Upload generated QR codes to a CDN (AWS S3, Cloudinary) for permanent hosting:

```typescript
const handleSaveToCloud = async () => {
  const blob = await qrRef.current?.getRawData('png');
  
  const formData = new FormData();
  formData.append('file', blob, 'qr-code.png');
  
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });
  
  const { url } = await response.json();
  console.log('QR code saved:', url);
};
```

## 🧪 Testing Scannability

To ensure your QR codes work:

1. **Generate a QR code** with your desired settings
2. **Download the PNG version**
3. **Test with multiple devices:**
   - iPhone camera app
   - Android camera app
   - Dedicated QR scanner apps
4. **Test with logo:** Ensure the logo doesn't cover too much (keep imageSize ≤ 0.4)
5. **Test error correction:** Verify QR works even if partially obscured

## 🎯 Performance Tips

- QR instance is stable (created once, updated dynamically)
- File uploads use FileReader API (no server needed)
- Downloads are client-side (no network requests)
- Tailwind CSS purges unused styles in production
- Vite provides fast HMR during development

## 📦 Dependencies

- **qr-code-styling** (^1.6.0-rc.1) - QR code generation with styling
- **react** (^18.2.0) - UI framework
- **react-dom** (^18.2.0) - React DOM bindings
- **lucide-react** (^0.294.0) - Icon library
- **tailwindcss** (^3.3.6) - Utility-first CSS
- **typescript** (^5.2.2) - Type safety
- **vite** (^5.0.8) - Build tool

## 🚢 Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 📝 License

MIT License - feel free to use this in your projects!

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 💡 Future Enhancements

- [ ] More preset styles (neon, pastel, monochrome)
- [ ] Custom color picker for gradient colors
- [ ] Bulk QR generation from CSV
- [ ] Analytics tracking for QR scans
- [ ] Dynamic QR codes (editable after creation)
- [ ] QR code templates library
- [ ] API integration for URL shortening

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
