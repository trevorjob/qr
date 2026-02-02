# 🎨 Preset System Explained

## Overview

The preset system provides pre-configured QR code styles that users can select with one click. Each preset is a complete configuration object that controls every aspect of the QR code's appearance.

---

## Preset Structure

### Complete Type Definition

```typescript
interface QRPreset {
  id: string;              // Unique identifier
  name: string;            // Display name
  description: string;     // User-facing description
  options: QRCodeOptions;  // Complete QR configuration
}
```

### QRCodeOptions Breakdown

```typescript
interface QRCodeOptions {
  // Basic dimensions
  width: number;           // QR code width in pixels
  height: number;          // QR code height in pixels
  data: string;            // URL or text to encode
  margin: number;          // White space around QR code
  
  // Error correction and encoding
  qrOptions: {
    errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';  // We use 'H' (30%)
  };
  
  // QR dot styling (the main pattern)
  dotsOptions: {
    color?: string;        // Solid color
    gradient?: {...};      // Or gradient
    type: DotType;         // Shape of dots
  };
  
  // Corner square styling (outer corners)
  cornersSquareOptions: {
    color?: string;
    gradient?: {...};
    type: CornerSquareType;
  };
  
  // Corner dot styling (inner corners)
  cornersDotOptions: {
    color?: string;
    gradient?: {...};
    type: CornerDotType;
  };
  
  // Background styling
  backgroundOptions: {
    color?: string;
    gradient?: {...};
  };
  
  // Logo/image configuration
  imageOptions: {
    hideBackgroundDots: boolean;  // Clear area behind logo
    imageSize: number;            // 0.0-1.0 (fraction of QR size)
    margin: number;               // Padding around logo
  };
}
```

---

## The Three Built-In Presets

### 1. Classic Light ☀️

**Use case:** Professional documents, business cards, print materials

**Visual characteristics:**
- Clean white background
- Dark rounded dots
- Extra-rounded corner squares
- Timeless, professional look

**Configuration:**
```typescript
{
  id: 'classic-light',
  name: 'Classic Light',
  description: 'Clean white background with dark rounded dots',
  options: {
    width: 300,
    height: 300,
    data: 'https://example.com',
    margin: 10,
    
    qrOptions: {
      errorCorrectionLevel: 'H',  // 30% tolerance
    },
    
    dotsOptions: {
      color: '#1a1a1a',           // Almost black
      type: 'rounded',            // Rounded dots, not squares
    },
    
    cornersSquareOptions: {
      color: '#1a1a1a',
      type: 'extra-rounded',      // Very rounded corners
    },
    
    cornersDotOptions: {
      color: '#1a1a1a',
      type: 'dot',                // Circular inner dots
    },
    
    backgroundOptions: {
      color: '#ffffff',           // Pure white
    },
    
    imageOptions: {
      hideBackgroundDots: true,   // Clear space for logo
      imageSize: 0.4,             // Logo is 40% of QR size
      margin: 8,                  // 8px padding around logo
    },
  },
}
```

**When to use:**
- Business presentations
- Printed flyers
- Product packaging
- Any context requiring a clean, professional look

---

### 2. Dark Mode 🌙

**Use case:** Dark-themed websites, modern apps, night mode interfaces

**Visual characteristics:**
- Dark background (#0a0a0a - almost black)
- White rounded dots
- Glassmorphism aesthetic
- Modern, sleek appearance

**Configuration:**
```typescript
{
  id: 'dark-mode',
  name: 'Dark Mode',
  description: 'Sleek dark theme with white rounded elements',
  options: {
    width: 300,
    height: 300,
    data: 'https://example.com',
    margin: 10,
    
    qrOptions: {
      errorCorrectionLevel: 'H',
    },
    
    dotsOptions: {
      color: '#ffffff',           // Pure white
      type: 'rounded',
    },
    
    cornersSquareOptions: {
      color: '#ffffff',
      type: 'extra-rounded',
    },
    
    cornersDotOptions: {
      color: '#ffffff',
      type: 'dot',
    },
    
    backgroundOptions: {
      color: '#0a0a0a',           // Almost black
    },
    
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: 0.4,
      margin: 8,
    },
  },
}
```

**When to use:**
- Dark-themed websites
- Mobile apps with dark mode
- Digital displays
- Modern, tech-focused contexts

**Pro tip:** This preset looks amazing on dark backgrounds. For light backgrounds, it needs a dark container.

---

### 3. Gradient Brand 🎨

**Use case:** Marketing materials, social media, branding initiatives

**Visual characteristics:**
- Purple-to-pink linear gradient
- Dot-style modules (circular, not rounded squares)
- Eye-catching and modern
- High visual appeal

**Configuration:**
```typescript
{
  id: 'gradient-brand',
  name: 'Gradient Brand',
  description: 'Stunning gradient with dot-style modules',
  options: {
    width: 300,
    height: 300,
    data: 'https://example.com',
    margin: 10,
    
    qrOptions: {
      errorCorrectionLevel: 'H',
    },
    
    dotsOptions: {
      gradient: {                 // Gradient instead of solid color!
        type: 'linear',
        rotation: 45,             // 45-degree angle
        colorStops: [
          { offset: 0, color: '#8B5CF6' },  // Purple start
          { offset: 1, color: '#EC4899' },  // Pink end
        ],
      },
      type: 'dots',               // Circular dots
    },
    
    cornersSquareOptions: {
      gradient: {                 // Same gradient on corners
        type: 'linear',
        rotation: 45,
        colorStops: [
          { offset: 0, color: '#8B5CF6' },
          { offset: 1, color: '#EC4899' },
        ],
      },
      type: 'extra-rounded',
    },
    
    cornersDotOptions: {
      color: '#8B5CF6',           // Solid purple for inner dots
      type: 'dot',
    },
    
    backgroundOptions: {
      color: '#ffffff',           // White background
    },
    
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: 0.4,
      margin: 8,
    },
  },
}
```

**When to use:**
- Social media posts
- Marketing campaigns
- Event posters
- Brand materials
- Any context where you want to stand out

**Color customization:**
You can easily change the gradient colors:
```typescript
colorStops: [
  { offset: 0, color: '#your-start-color' },
  { offset: 1, color: '#your-end-color' },
]
```

---

## Configuration Deep Dive

### Error Correction Levels

| Level | Recovery | Use Case |
|-------|----------|----------|
| L | 7% | Clean QR, no logo |
| M | 15% | Minor damage tolerance |
| Q | 25% | Good logo support |
| **H** | **30%** | **Best for logos (we use this)** |

We use **Level H** because:
- Allows logos up to 40% of QR size
- QR still works if partially covered
- Maximum reliability

### Dot Types

Available types for `dotsOptions.type`:

| Type | Appearance | Visual Impact |
|------|------------|---------------|
| `'square'` | ■ Classic squares | Traditional, high contrast |
| `'rounded'` | ● Rounded squares | Softer, modern |
| `'dots'` | ● Perfect circles | Playful, distinctive |
| `'classy'` | ◆ Diagonal cuts | Elegant, unique |
| `'classy-rounded'` | ◊ Rounded diagonal cuts | Sophisticated |
| `'extra-rounded'` | ● Very rounded | Smooth, premium |

**Classic Light & Dark Mode:** Use `'rounded'`  
**Gradient Brand:** Uses `'dots'` for maximum visual impact

### Corner Types

**Outer corners (`cornersSquareOptions`):**
- `'dot'` - Circular
- `'square'` - Sharp corners
- `'extra-rounded'` - Very rounded (we use this)

**Inner corners (`cornersDotOptions`):**
- `'dot'` - Circular (we use this)
- `'square'` - Sharp corners

### Gradient Configuration

```typescript
gradient: {
  type: 'linear' | 'radial',
  rotation: number,  // 0-360 degrees (linear only)
  colorStops: [
    { offset: 0, color: '#START' },    // Start color (0 = 0%)
    { offset: 0.5, color: '#MIDDLE' }, // Optional middle
    { offset: 1, color: '#END' },      // End color (1 = 100%)
  ],
}
```

**Examples:**

**Horizontal gradient:**
```typescript
rotation: 0  // Left to right
```

**Vertical gradient:**
```typescript
rotation: 90  // Top to bottom
```

**Diagonal gradient (used in Gradient Brand):**
```typescript
rotation: 45  // Top-left to bottom-right
```

**Radial gradient:**
```typescript
type: 'radial'  // Center outward
```

### Logo/Image Settings

```typescript
imageOptions: {
  hideBackgroundDots: true,   // Essential: clears dots behind logo
  imageSize: 0.4,             // 40% of QR size (max recommended)
  margin: 8,                  // Padding around logo (px)
}
```

**Safe ranges:**
- `imageSize`: 0.2 - 0.4 (20% - 40%)
- `margin`: 4 - 12 pixels

**Why 0.4 max?**
- With error correction Level H (30%), we have 30% tolerance
- Using 40% image + margin ≈ 30% coverage
- Stays within safe zone for scannability

---

## How Presets Work in the Code

### 1. Preset Selection

In [QRGenerator.tsx](file:///c:/Users/cheny/Documents/qr/src/components/QRGenerator.tsx):

```typescript
const [selectedPresetId, setSelectedPresetId] = useState('classic-light');
```

User clicks a preset → `setSelectedPresetId('dark-mode')` → triggers re-render

### 2. Options Retrieval

```typescript
const getCurrentOptions = (): QRCodeOptions => {
  const preset = presets.find((p) => p.id === selectedPresetId);
  if (!preset) return presets[0].options;

  return {
    ...preset.options,
    data: url,           // Override with current URL
    image: logoImage,    // Override with current logo
  };
};
```

This function:
1. Finds the selected preset
2. Spreads its options
3. Overrides `data` with current URL
4. Overrides `image` with current logo

### 3. QR Update

```typescript
useEffect(() => {
  if (qrRef.current && url) {
    qrRef.current.update(getCurrentOptions());
  }
}, [url, selectedPresetId, logoImage]);
```

Whenever URL, preset, or logo changes → update QR with new options

---

## Adding a Custom Preset

### Step 1: Define the Preset

Edit [src/config/presets.ts](file:///c:/Users/cheny/Documents/qr/src/config/presets.ts):

```typescript
{
  id: 'ocean-blue',
  name: 'Ocean Blue',
  description: 'Calming blue gradient',
  options: {
    width: 300,
    height: 300,
    data: 'https://example.com',
    margin: 10,
    qrOptions: {
      errorCorrectionLevel: 'H',
    },
    dotsOptions: {
      gradient: {
        type: 'linear',
        rotation: 135,
        colorStops: [
          { offset: 0, color: '#1E3A8A' },  // Deep blue
          { offset: 1, color: '#3B82F6' },  // Bright blue
        ],
      },
      type: 'rounded',
    },
    cornersSquareOptions: {
      color: '#1E3A8A',
      type: 'extra-rounded',
    },
    cornersDotOptions: {
      color: '#3B82F6',
      type: 'dot',
    },
    backgroundOptions: {
      color: '#ffffff',
    },
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: 0.4,
      margin: 8,
    },
  },
}
```

### Step 2: Add Preview Color

Edit [src/components/ControlPanel.tsx](file:///c:/Users/cheny/Documents/qr/src/components/ControlPanel.tsx):

```typescript
const getPresetColor = (presetId: string): string => {
  switch (presetId) {
    case 'classic-light':
      return '#1a1a1a';
    case 'dark-mode':
      return '#ffffff';
    case 'gradient-brand':
      return 'linear-gradient(45deg, #8B5CF6, #EC4899)';
    case 'ocean-blue':  // Add this
      return 'linear-gradient(135deg, #1E3A8A, #3B82F6)';
    default:
      return '#000000';
  }
};
```

### Step 3: Test

1. Save files
2. Vite will auto-reload
3. New preset appears in UI
4. Click it → QR updates
5. Test scannability with phone

---

## Best Practices

### ✅ Do's

- **Use error correction Level H** for logo support
- **Test scannability** after customization
- **Keep imageSize ≤ 0.4** for safe logo embedding
- **Use rounded or dot types** for modern aesthetics
- **Provide descriptive names** for custom presets
- **Match corner styles** to overall aesthetic

### ❌ Don'ts

- **Don't use extremely low contrast** colors (QR won't scan)
- **Don't make logos too large** (>40% breaks scanning)
- **Don't use error correction L** if using logos
- **Don't forget to add preview color** in ControlPanel
- **Don't use overly complex gradients** (can reduce scannability)

---

## Preset Ideas for Extension

### Minimalist Pastel
```typescript
dotsOptions: { color: '#FCA5A5', type: 'dots' }  // Light pink dots
backgroundOptions: { color: '#FEF3C7' }          // Light yellow bg
```

### Neon Cyberpunk
```typescript
dotsOptions: { color: '#00FF00', type: 'square' }
backgroundOptions: { color: '#000000' }
cornersSquareOptions: { color: '#FF00FF', type: 'square' }
```

### Earth Tones
```typescript
dotsOptions: {
  gradient: {
    type: 'linear',
    rotation: 90,
    colorStops: [
      { offset: 0, color: '#92400E' },  // Brown
      { offset: 1, color: '#16A34A' },  // Green
    ],
  },
}
```

### Monochrome
```typescript
dotsOptions: { color: '#374151', type: 'rounded' }
cornersSquareOptions: { color: '#6B7280', type: 'extra-rounded' }
backgroundOptions: { color: '#F9FAFB' }
```

---

## Summary

The preset system is:
- **Flexible:** Easy to add new presets
- **Type-safe:** Full TypeScript support
- **User-friendly:** One-click switching
- **Extensible:** Supports all qr-code-styling options
- **Performant:** Updates efficiently without re-creation

To create a new preset:
1. Add configuration to `presets.ts`
2. Add preview color to `ControlPanel.tsx`
3. Test scannability
4. Done!

The system is designed to make it trivial to add new styles while maintaining code quality and user experience.
