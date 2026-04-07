# QR Code Generator 🎨

Modern web application untuk generate QR code dengan customization lengkap, live preview, dan multiple export options.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/react-18-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

### 📱 Data Types Support

- **URL** - Website links
- **Text** - Plain text messages
- **WiFi** - WiFi credentials untuk auto-connect
- **vCard** - Contact information
- **Email** - Email addresses dengan subject & body
- **SMS** - SMS dengan nomor & pesan
- **Phone** - Phone numbers

### 🎨 Customization

- **Color Picker** - 36 preset colors + custom color picker untuk foreground & background
- **QR Styles** - 6 style options: Rounded, Dots, Square, Classy, Classy Rounded, Extra Rounded
- **Corner Styles** - Customize corner squares dan corner dots secara terpisah
- **Size Control** - Ukuran preview 200px - 500px
- **Margin Control** - Margin 0px - 50px
- **Logo Upload** - Upload logo custom di tengah QR (max 2MB, auto error correction ke High)
- **24 Preset Themes** - Termasuk Red Alert, White Red, Teal Punch, Indigo Burst, Emerald Lux, dll

### 📤 Export Options

- **PNG** - High-resolution (2048×2048px) untuk digital use
- **JPG** - Compressed format (2048×2048px, 95% quality)
- **SVG** - Scalable vector untuk print berkualitas infinite
- **PDF** - Print-ready document format (A4 paper)
- **Quick Actions** - Copy to clipboard & Share via Web Share API

### 🎯 User Experience

- ✅ **Live Preview** - Real-time QR generation
- ✅ **Contrast Warning** - Alert untuk low contrast combinations
- ✅ **Responsive Design** - Mobile, tablet, dan desktop friendly
- ✅ **Dark Mode** - Full dark theme support
- ✅ **Sticky Preview** - Preview panel tetap visible saat scroll
- ✅ **Hot Reload** - Instant refresh saat development
- ✅ **Privacy First** - Semua processing di browser, no server upload
- ✅ **Offline Support** - Works without internet after initial load

---

## 🚀 Quick Start

### Option 1: Standalone (No Installation) ⚡

**Paling mudah** - Tidak perlu install apapun!

1. Buka folder `standalone/`
2. Double-click `qr-generator.html`
3. Browser akan membuka aplikasi - langsung bisa digunakan!

✅ No Node.js required  
✅ No npm install  
✅ Works offline  
✅ All features included

---

### Option 2: Docker (Production Ready) 🐳

**Recommended untuk deployment**

```bash
# Start aplikasi
docker-compose up -d

# Akses di http://localhost:3000
```

**Development mode dengan hot reload:**

```bash
docker-compose --profile dev up qrcode-generator-dev

# Dev server di http://localhost:3001
```

**Docker commands:**

```bash
# Stop containers
docker-compose down

# View logs
docker-compose logs -f

# Rebuild
docker-compose up --build
```

---

### Option 3: Node.js Development 💻

**Untuk development dan customization**

#### Prerequisites

- Node.js 18+ ([Download here](https://nodejs.org/))

#### Installation

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
# Server akan buka di http://localhost:9090

# 3. Build untuk production
npm run build

# 4. Preview production build
npm run preview
```

#### Available Scripts

```bash
npm run dev      # Start dev server dengan hot reload
npm run build    # Build production files ke folder dist/
npm run preview  # Preview production build locally
npm run lint     # Run ESLint untuk check code quality
```

---

## 📖 Usage Guide

### Basic Usage

1. **Pilih Data Type** - URL, Text, WiFi, vCard, Email, SMS, atau Phone
2. **Input Data** - Masukkan data sesuai type yang dipilih
3. **Customize** - Pilih warna, style, size sesuai kebutuhan
4. **Preview** - Lihat hasil QR code di panel kanan
5. **Export** - Download dalam format yang diinginkan

### Tips untuk QR Code Terbaik

#### Color Contrast

- Gunakan **high contrast** antara foreground dan background
- Dark on light atau light on dark paling mudah di-scan
- Aplikasi akan memberi warning jika contrast terlalu rendah

#### Error Correction Levels

- **L (Low 7%)** - Untuk QR simple tanpa logo, ukuran file kecil
- **M (Medium 15%)** - Default, seimbang antara ukuran dan reliability
- **Q (Quartile 25%)** - Lebih aman untuk QR yang akan banyak digunakan
- **H (High 30%)** - Otomatis dipilih saat upload logo, paling aman

#### Export Guidelines

- **PNG** - Best untuk web dan digital display
- **JPG** - Untuk file size lebih kecil, background tidak transparent
- **SVG** - Perfect untuk print, zoom tanpa pixelated
- **PDF** - Ready untuk print di kertas A4

#### Logo Upload

- Max file size: **2MB**
- Format support: PNG, JPG, GIF, WebP, SVG
- Error correction otomatis dinaikkan ke **High (H)** saat upload logo
- Logo akan di-center dengan margin 5px

---

## 🏗️ Technology Stack

### Frontend

- **React 18** - UI framework dengan hooks
- **Vite** - Lightning fast build tool & dev server
- **TailwindCSS 3** - Utility-first CSS framework

### Libraries

- **qr-code-styling** - Advanced QR code generation
- **jsPDF** - PDF generation library
- **lucide-react** - Beautiful modern icons
- **file-saver** - File download handling

### Development

- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

---

## 🌐 Browser Compatibility

| Browser     | Version |
| ----------- | ------- |
| Chrome/Edge | 90+     |
| Firefox     | 88+     |
| Safari      | 14+     |
| Opera       | 76+     |

**Required Features:**

- ES6+ JavaScript support
- Canvas API
- File API
- Web Share API (optional, untuk share function)

---

## 📁 Project Structure

```
qr-generator/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── QRCodeGenerator.jsx     # Main generator component
│   │   ├── ColorPicker.jsx         # Color picker dengan presets
│   │   ├── StyleSelector.jsx       # QR style selector
│   │   ├── PresetThemes.jsx        # 24 preset themes
│   │   ├── DataTypeSelector.jsx    # 7 data types support
│   │   ├── CornerStyleSelector.jsx # Corner customization
│   │   └── Header.jsx              # App header
│   ├── App.jsx          # Root component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── standalone/          # Standalone HTML version
│   ├── qr-generator.html
│   └── README.md
├── docker-compose.yml   # Docker compose config
├── Dockerfile           # Docker image config
├── nginx.conf           # Nginx config untuk production
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # TailwindCSS configuration
└── package.json         # Dependencies & scripts
```

---

## 🐳 Docker Details

### Production Container

- **Base Image**: node:18-alpine (build), nginx:alpine (runtime)
- **Port**: 3000
- **Size**: ~50MB (multi-stage optimized)
- **Server**: Nginx serving static files

### Development Container

- **Base Image**: node:18-alpine
- **Port**: 3001
- **Features**: Hot reload, volume mounting untuk live code updates
- **Profile**: `dev` (must be explicitly enabled)

### Security

- Non-root user execution
- Read-only root filesystem ready
- No unnecessary packages
- Minimal attack surface

---

## ⚙️ Configuration

### Vite Config (`vite.config.js`)

```javascript
export default defineConfig({
  base: "/qr-generator/", // Base URL path
  server: {
    port: 9090, // Dev server port (auto-increment jika in use)
    open: true, // Auto-open browser
    hmr: true, // Hot module replacement
    watch: {
      usePolling: true, // Important untuk Windows filesystem
    },
  },
});
```

### TailwindCSS Customization

- **Dark mode**: class-based toggling
- **Custom animations**: fadeIn, slideIn, shake, pulse, bounce, glow
- **Custom shadows**: Custom shadow utilities

---

## 🔧 Troubleshooting

### Port Already in Use

Vite akan otomatis try port berikutnya (9091, 9092, dll) jika 9090 sudah digunakan.

### Dark Mode Not Working

Pastikan ada theme switcher component di Header.jsx dan localStorage support.

### Hot Reload Not Working (Windows)

Config `watch: { usePolling: true }` di vite.config.js sudah included untuk fix Windows filesystem watching.

### QR Code Not Scannable

- Check contrast warning
- Pastikan foreground dan background memiliki contrast tinggi
- Jangan gunakan warna yang terlalu mirip
- Test dengan berbagai QR scanner apps

### Logo Upload Failed

- Check file size < 2MB
- Support format: PNG, JPG, GIF, WebP, SVG
- Try compress image jika terlalu besar

---

## 📝 License

MIT License - Free untuk personal dan commercial use.

---

## 🤝 Contributing

Contributions welcome! Feel free untuk:

- Report bugs via issues
- Submit feature requests
- Create pull requests

---

## 📧 Support

Untuk pertanyaan dan support:

- Create an issue di GitHub repository
- Check existing issues untuk solutions

---

**Built with ❤️ using React + Vite + TailwindCSS**

- Safari 14+
- Opera 76+

## Features Breakdown

### Error Correction

The app automatically adjusts QR code error correction levels:

- **Medium (M)** - Default, 15% error correction
- **High (H)** - When logo is added, 30% error correction

This ensures QR codes remain scannable even with a logo overlay.

### Contrast Detection

The app calculates color contrast ratios and warns you if the combination may be difficult to scan. Minimum recommended contrast ratio is 3:1.

### History Management

- Stores last 10 QR codes in browser localStorage
- Includes timestamp and configuration
- Quick reload of previous QR codes
- Clear all history option

## File Structure

```
qrcode-generator/
├── public/
│   └── qr-icon.svg
├── src/
│   ├── components/
│   │   ├── ColorPicker.jsx
│   │   ├── Header.jsx
│   │   ├── PresetThemes.jsx
│   │   ├── QRCodeGenerator.jsx
│   │   ├── QRHistory.jsx
│   │   └── StyleSelector.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Customization

### Adding New Themes

Edit `src/components/PresetThemes.jsx` and add to the themes array:

```javascript
{ name: 'Your Theme', foreground: '#000000', background: '#ffffff' }
```

### Adding New Styles

Edit `src/components/StyleSelector.jsx` and add to the styles array.

### Changing Default Settings

Edit the initial `options` state in `src/components/QRCodeGenerator.jsx`.

## Performance

- Initial load: < 500KB (gzipped)
- QR generation: < 50ms
- Fully client-side processing
- No external API calls
- Works offline after first load

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please open an issue on the repository.

## Roadmap

Potential future enhancements:

- [ ] Batch QR code generation
- [ ] User accounts with cloud sync
- [ ] More export formats (WebP, TIFF)
- [ ] QR code templates
- [ ] Advanced analytics tracking
- [ ] QR code scanning feature
- [ ] API integration options

---

Made with ❤️ using React and modern web technologies
