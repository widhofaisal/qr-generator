import { useState, useEffect, useRef } from 'react'
import QRCodeStyling from 'qr-code-styling'
import { jsPDF } from 'jspdf'
import { 
  Download, 
  Upload, 
  X, 
  AlertCircle, 
  Palette, 
  Copy, 
  Share2, 
  Check,
  Settings,
  Image,
  Eye,
  Zap,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import ColorPicker from './ColorPicker'
import StyleSelector from './StyleSelector'
import PresetThemes from './PresetThemes'
import DataTypeSelector, { generateQRValue } from './DataTypeSelector'
import CornerStyleSelector from './CornerStyleSelector'

const QRCodeGenerator = () => {
  // Data type state
  const [dataType, setDataType] = useState('url')
  const [formData, setFormData] = useState({ content: 'https://example.com' })
  const [text, setText] = useState('https://example.com')
  
  const [qrCode, setQrCode] = useState(null)
  const [logo, setLogo] = useState(null)
  const [error, setError] = useState('')
  const [contrastWarning, setContrastWarning] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [downloadSuccess, setDownloadSuccess] = useState(false)

  const [options, setOptions] = useState({
    width: 300,
    height: 300,
    type: 'svg',
    data: 'https://example.com',
    margin: 10,
    qrOptions: {
      typeNumber: 0,
      mode: 'Byte',
      errorCorrectionLevel: 'M'
    },
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: 0.4,
      margin: 5,
      crossOrigin: 'anonymous'
    },
    dotsOptions: {
      color: '#000000',
      type: 'rounded'
    },
    backgroundOptions: {
      color: '#ffffff'
    },
    cornersSquareOptions: {
      color: '#000000',
      type: 'extra-rounded'
    },
    cornersDotOptions: {
      color: '#000000',
      type: 'dot'
    }
  })

  const qrRef = useRef(null)
  const fileInputRef = useRef(null)

  // Initialize QR Code
  useEffect(() => {
    const qr = new QRCodeStyling(options)
    setQrCode(qr)
    if (qrRef.current) {
      qrRef.current.innerHTML = ''
      qr.append(qrRef.current)
    }
  }, [])

  // Update QR Code when options change
  useEffect(() => {
    if (qrCode) {
      qrCode.update(options)
      checkContrast()
    }
  }, [options, qrCode])

  // Update text when form data changes
  useEffect(() => {
    const qrValue = generateQRValue(dataType, formData)
    setText(qrValue)
    if (qrValue.trim()) {
      updateOptions('data', qrValue)
      setError('')
    }
  }, [dataType, formData])

  // Check color contrast
  const checkContrast = () => {
    const fgColor = options.dotsOptions.color
    const bgColor = options.backgroundOptions.color
    const contrast = getContrastRatio(fgColor, bgColor)
    setContrastWarning(contrast < 3)
  }

  const getContrastRatio = (color1, color2) => {
    const getLuminance = (color) => {
      const rgb = parseInt(color.slice(1), 16)
      const r = (rgb >> 16) & 0xff
      const g = (rgb >> 8) & 0xff
      const b = (rgb >> 0) & 0xff
      const [rs, gs, bs] = [r, g, b].map(c => {
        c = c / 255
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
      })
      return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
    }

    const l1 = getLuminance(color1)
    const l2 = getLuminance(color2)
    const lighter = Math.max(l1, l2)
    const darker = Math.min(l1, l2)
    return (lighter + 0.05) / (darker + 0.05)
  }

  const updateOptions = (key, value) => {
    setOptions(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const updateNestedOptions = (parent, key, value) => {
    setOptions(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [key]: value
      }
    }))
  }

  const handleDataTypeChange = (type) => {
    setDataType(type)
    setFormData({})
    setError('')
  }

  const handleFormDataChange = (newData) => {
    setFormData(newData)
  }

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError('Ukuran logo maksimal 2MB')
        return
      }

      const reader = new FileReader()
      reader.onload = (event) => {
        setLogo(event.target.result)
        updateOptions('image', event.target.result)
        updateNestedOptions('qrOptions', 'errorCorrectionLevel', 'H')
      }
      reader.readAsDataURL(file)
    }
  }

  const removeLogo = () => {
    setLogo(null)
    updateOptions('image', undefined)
    updateNestedOptions('qrOptions', 'errorCorrectionLevel', 'M')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const copyToClipboard = async () => {
    if (!text.trim()) return
    
    try {
      // Create a canvas from SVG for clipboard
      const svg = qrRef.current?.querySelector('svg')
      if (svg) {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        canvas.width = 1024
        canvas.height = 1024
        
        const img = new window.Image()
        const svgData = new XMLSerializer().serializeToString(svg)
        const blob = new Blob([svgData], { type: 'image/svg+xml' })
        const url = URL.createObjectURL(blob)
        
        img.onload = async () => {
          ctx.fillStyle = options.backgroundOptions.color
          ctx.fillRect(0, 0, 1024, 1024)
          ctx.drawImage(img, 0, 0, 1024, 1024)
          
          canvas.toBlob(async (blob) => {
            try {
              await navigator.clipboard.write([
                new ClipboardItem({ 'image/png': blob })
              ])
              setCopied(true)
              setTimeout(() => setCopied(false), 2000)
            } catch {
              // Fallback: copy text
              await navigator.clipboard.writeText(text)
              setCopied(true)
              setTimeout(() => setCopied(false), 2000)
            }
          }, 'image/png')
          
          URL.revokeObjectURL(url)
        }
        img.src = url
      }
    } catch (err) {
      console.error('Copy failed:', err)
    }
  }

  const shareQR = async () => {
    if (!navigator.share) {
      setError('Fitur berbagi tidak tersedia di browser ini')
      return
    }
    
    try {
      await navigator.share({
        title: 'QR Code',
        text: text,
        url: text.startsWith('http') ? text : undefined
      })
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Share failed:', err)
      }
    }
  }

  const downloadQR = async (format) => {
    if (!text.trim()) {
      setError('Masukkan data terlebih dahulu')
      return
    }

    setDownloading(true)

    try {
      const exportSize = 2048
      const highResOptions = {
        ...options,
        width: exportSize,
        height: exportSize,
        type: format === 'svg' ? 'svg' : 'canvas'
      }

      if (format === 'pdf') {
        const tempQR = new QRCodeStyling(highResOptions)
        const tempDiv = document.createElement('div')
        tempQR.append(tempDiv)
        await new Promise(resolve => setTimeout(resolve, 200))
        const tempCanvas = tempDiv.querySelector('canvas')
        
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4'
        })
        const imgData = tempCanvas.toDataURL('image/png', 1.0)
        const pdfWidth = pdf.internal.pageSize.getWidth()
        const pdfHeight = pdf.internal.pageSize.getHeight()
        const size = Math.min(pdfWidth, pdfHeight) * 0.8
        const x = (pdfWidth - size) / 2
        const y = (pdfHeight - size) / 2
        
        pdf.addImage(imgData, 'PNG', x, y, size, size)
        pdf.save('qrcode.pdf')
        
        tempDiv.remove()
      } else if (format === 'svg') {
        qrCode.download({ 
          name: 'qrcode', 
          extension: 'svg'
        })
      } else {
        const tempQR = new QRCodeStyling(highResOptions)
        const tempDiv = document.createElement('div')
        tempQR.append(tempDiv)
        await new Promise(resolve => setTimeout(resolve, 200))
        
        const tempCanvas = tempDiv.querySelector('canvas')
        const link = document.createElement('a')
        link.download = `qrcode.${format}`
        
        const quality = format === 'jpg' ? 0.95 : 1.0
        const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png'
        link.href = tempCanvas.toDataURL(mimeType, quality)
        
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        
        tempDiv.remove()
      }

      setDownloadSuccess(true)
      setTimeout(() => setDownloadSuccess(false), 2000)
    } catch (err) {
      setError('Gagal mengunduh QR code. Silakan coba lagi.')
      console.error(err)
    } finally {
      setDownloading(false)
    }
  }

  const applyTheme = (theme) => {
    setOptions(prev => ({
      ...prev,
      dotsOptions: {
        ...prev.dotsOptions,
        color: theme.foreground,
        type: theme.dotsType || prev.dotsOptions.type
      },
      backgroundOptions: {
        color: theme.background
      },
      cornersSquareOptions: {
        ...prev.cornersSquareOptions,
        color: theme.foreground
      },
      cornersDotOptions: {
        ...prev.cornersDotOptions,
        color: theme.foreground
      }
    }))
  }

  const errorCorrectionLevels = [
    { value: 'L', label: 'Low (7%)', description: 'Ukuran kecil' },
    { value: 'M', label: 'Medium (15%)', description: 'Seimbang' },
    { value: 'Q', label: 'Quartile (25%)', description: 'Lebih aman' },
    { value: 'H', label: 'High (30%)', description: 'Paling aman' }
  ]

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      {/* Left Panel - Controls */}
      <div className="lg:col-span-3 space-y-6">
        {/* Input Section */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            <span>Data QR Code</span>
          </h2>
          
          <DataTypeSelector
            selectedType={dataType}
            onTypeChange={handleDataTypeChange}
            formData={formData}
            onFormDataChange={handleFormDataChange}
          />

          {error && (
            <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-2 text-red-700 dark:text-red-400 text-sm animate-shake">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {contrastWarning && (
            <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl flex items-start gap-2 text-amber-700 dark:text-amber-400 text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Kontras rendah! QR code mungkin sulit dipindai.</span>
            </div>
          )}
        </div>

        {/* Preset Themes */}
        <PresetThemes 
          onApplyTheme={applyTheme} 
          currentColors={{
            foreground: options.dotsOptions.color,
            background: options.backgroundOptions.color
          }}
        />

        {/* Customization Section */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Palette className="w-5 h-5 text-purple-500" />
            <span>Kustomisasi</span>
          </h2>

          <div className="space-y-6">
            {/* Colors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ColorPicker
                label="Warna QR"
                color={options.dotsOptions.color}
                onChange={(color) => {
                  updateNestedOptions('dotsOptions', 'color', color)
                  updateNestedOptions('cornersSquareOptions', 'color', color)
                  updateNestedOptions('cornersDotOptions', 'color', color)
                }}
              />
              <ColorPicker
                label="Warna Background"
                color={options.backgroundOptions.color}
                onChange={(color) => updateNestedOptions('backgroundOptions', 'color', color)}
              />
            </div>

            {/* Style Selector */}
            <StyleSelector
              value={options.dotsOptions.type}
              onChange={(type) => updateNestedOptions('dotsOptions', 'type', type)}
            />

            {/* Size */}
            <div>
              <label className="label flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Ukuran Preview
                </span>
                <span className="text-blue-600 dark:text-blue-400 font-semibold">{options.width}px</span>
              </label>
              <input
                type="range"
                min="200"
                max="500"
                step="25"
                value={options.width}
                onChange={(e) => {
                  const size = parseInt(e.target.value)
                  updateOptions('width', size)
                  updateOptions('height', size)
                }}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>200px</span>
                <span>500px</span>
              </div>
            </div>

            {/* Margin */}
            <div>
              <label className="label flex items-center justify-between">
                <span>Margin</span>
                <span className="text-blue-600 dark:text-blue-400 font-semibold">{options.margin}px</span>
              </label>
              <input
                type="range"
                min="0"
                max="50"
                step="5"
                value={options.margin}
                onChange={(e) => updateOptions('margin', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Logo Upload */}
            <div>
              <label className="label flex items-center gap-2">
                <Image className="w-4 h-4" />
                Logo (Opsional)
              </label>
              <div className="flex gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                  id="logo-upload"
                />
                <label
                  htmlFor="logo-upload"
                  className="btn btn-secondary flex-1 cursor-pointer flex items-center justify-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Upload className="w-4 h-4" />
                  {logo ? 'Ganti Logo' : 'Upload Logo'}
                </label>
                {logo && (
                  <button
                    onClick={removeLogo}
                    className="btn btn-secondary px-3 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                    title="Hapus logo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {logo && (
                <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center gap-3">
                  <img src={logo} alt="Logo preview" className="w-12 h-12 object-contain rounded-lg border border-gray-200 dark:border-gray-700" />
                  <div className="text-sm">
                    <p className="text-gray-700 dark:text-gray-300 font-medium">Logo ditambahkan</p>
                    <p className="text-xs text-gray-500">Error correction otomatis dinaikkan ke High</p>
                  </div>
                </div>
              )}
            </div>

            {/* Advanced Options Toggle */}
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-gray-200 dark:border-dark-border hover:border-blue-300 transition-colors"
            >
              <span className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                <Settings className="w-4 h-4" />
                Opsi Lanjutan
              </span>
              {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {/* Advanced Options */}
            {showAdvanced && (
              <div className="space-y-6 pt-2 animate-fadeIn">
                {/* Corner Styles */}
                <CornerStyleSelector
                  cornerSquareType={options.cornersSquareOptions.type}
                  cornerDotType={options.cornersDotOptions.type}
                  onCornerSquareChange={(type) => updateNestedOptions('cornersSquareOptions', 'type', type)}
                  onCornerDotChange={(type) => updateNestedOptions('cornersDotOptions', 'type', type)}
                />

                {/* Error Correction Level */}
                <div>
                  <label className="label">Error Correction Level</label>
                  <div className="grid grid-cols-4 gap-2">
                    {errorCorrectionLevels.map((level) => (
                      <button
                        key={level.value}
                        onClick={() => updateNestedOptions('qrOptions', 'errorCorrectionLevel', level.value)}
                        className={`p-2 rounded-lg border-2 transition-all text-center ${
                          options.qrOptions.errorCorrectionLevel === level.value
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                            : 'border-gray-200 dark:border-dark-border hover:border-blue-300'
                        }`}
                      >
                        <span className="text-lg font-bold">{level.value}</span>
                        <p className="text-[10px] text-gray-500 mt-0.5">{level.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Panel - Preview & Export (Sticky) */}
      <div className="lg:col-span-2">
        <div className="sticky top-4 space-y-6">
          {/* Preview */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Eye className="w-5 h-5 text-green-500" />
              <span>Preview</span>
            </h2>
            <div className="relative flex items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700">
              <div 
                ref={qrRef} 
                className="qr-code-container transition-all duration-300"
                style={{
                  filter: downloading ? 'blur(2px)' : 'none',
                  transform: downloading ? 'scale(0.98)' : 'scale(1)'
                }}
              />
              
              {downloading && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-black/50 rounded-xl">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent" />
                </div>
              )}
              
              {downloadSuccess && (
                <div className="absolute inset-0 flex items-center justify-center bg-green-500/20 rounded-xl animate-fadeIn">
                  <div className="bg-green-500 text-white rounded-full p-3">
                    <Check className="w-8 h-8" />
                  </div>
                </div>
              )}
            </div>
            
            {/* Quick Actions */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={copyToClipboard}
                disabled={!text.trim()}
                className={`flex-1 btn ${copied ? 'bg-green-500 text-white' : 'btn-secondary'} flex items-center justify-center gap-2`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Tersalin!' : 'Salin'}
              </button>
              {navigator.share && (
                <button
                  onClick={shareQR}
                  disabled={!text.trim()}
                  className="flex-1 btn btn-secondary flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Bagikan
                </button>
              )}
            </div>
          </div>

          {/* Export Options */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Download className="w-5 h-5 text-blue-500" />
              <span>Download</span>
            </h2>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => downloadQR('png')}
                className="btn bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all"
                disabled={!text.trim() || downloading}
              >
                PNG
              </button>
              <button
                onClick={() => downloadQR('jpg')}
                className="btn bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-md hover:shadow-lg transition-all"
                disabled={!text.trim() || downloading}
              >
                JPG
              </button>
              <button
                onClick={() => downloadQR('svg')}
                className="btn bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-md hover:shadow-lg transition-all"
                disabled={!text.trim() || downloading}
              >
                SVG
              </button>
              <button
                onClick={() => downloadQR('pdf')}
                className="btn bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-md hover:shadow-lg transition-all"
                disabled={!text.trim() || downloading}
              >
                PDF
              </button>
            </div>

            <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 text-center bg-gray-50 dark:bg-gray-800 rounded-lg py-2">
              Export resolusi tinggi (2048×2048px) untuk cetak
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QRCodeGenerator
