import { useState } from 'react'
import { 
  Link, 
  Type, 
  Wifi, 
  User, 
  Mail, 
  MessageSquare, 
  Phone,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

const dataTypes = [
  { 
    id: 'url', 
    label: 'URL / Link', 
    icon: Link, 
    placeholder: 'https://example.com',
    description: 'Website, sosial media, atau link apa pun'
  },
  { 
    id: 'text', 
    label: 'Teks', 
    icon: Type, 
    placeholder: 'Masukkan teks apa saja...',
    description: 'Teks biasa atau pesan'
  },
  { 
    id: 'wifi', 
    label: 'WiFi', 
    icon: Wifi, 
    placeholder: '',
    description: 'Bagikan kredensial WiFi'
  },
  { 
    id: 'vcard', 
    label: 'Kontak (vCard)', 
    icon: User, 
    placeholder: '',
    description: 'Kartu nama digital'
  },
  { 
    id: 'email', 
    label: 'Email', 
    icon: Mail, 
    placeholder: 'email@example.com',
    description: 'Alamat email dengan subjek opsional'
  },
  { 
    id: 'sms', 
    label: 'SMS', 
    icon: MessageSquare, 
    placeholder: '+62812345678',
    description: 'Nomor SMS dengan pesan'
  },
  { 
    id: 'phone', 
    label: 'Telepon', 
    icon: Phone, 
    placeholder: '+62812345678',
    description: 'Nomor telepon untuk panggilan langsung'
  }
]

export default function DataTypeSelector({ selectedType, onTypeChange, formData, onFormDataChange }) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  const selectedTypeData = dataTypes.find(t => t.id === selectedType)
  const SelectedIcon = selectedTypeData?.icon || Link

  const generateQRValue = (type, data) => {
    switch (type) {
      case 'url':
      case 'text':
        return data.content || ''
      case 'wifi':
        return `WIFI:T:${data.encryption || 'WPA'};S:${data.ssid || ''};P:${data.password || ''};H:${data.hidden ? 'true' : 'false'};;`
      case 'vcard':
        return `BEGIN:VCARD
VERSION:3.0
N:${data.lastName || ''};${data.firstName || ''}
FN:${data.firstName || ''} ${data.lastName || ''}
ORG:${data.organization || ''}
TITLE:${data.title || ''}
TEL:${data.phone || ''}
EMAIL:${data.email || ''}
URL:${data.website || ''}
ADR:;;${data.address || ''}
END:VCARD`
      case 'email':
        let emailStr = `mailto:${data.email || ''}`
        const params = []
        if (data.subject) params.push(`subject=${encodeURIComponent(data.subject)}`)
        if (data.body) params.push(`body=${encodeURIComponent(data.body)}`)
        if (params.length) emailStr += `?${params.join('&')}`
        return emailStr
      case 'sms':
        return `sms:${data.phone || ''}${data.message ? `?body=${encodeURIComponent(data.message)}` : ''}`
      case 'phone':
        return `tel:${data.phone || ''}`
      default:
        return data.content || ''
    }
  }

  const handleInputChange = (field, value) => {
    const newData = { ...formData, [field]: value }
    onFormDataChange(newData)
    // Generate the QR value
    const qrValue = generateQRValue(selectedType, newData)
    return qrValue
  }

  const renderForm = () => {
    switch (selectedType) {
      case 'url':
        return (
          <div>
            <label className="label">URL / Link</label>
            <input
              type="url"
              value={formData.content || ''}
              onChange={(e) => handleInputChange('content', e.target.value)}
              placeholder="https://example.com"
              className="input"
            />
          </div>
        )
      
      case 'text':
        return (
          <div>
            <label className="label">Teks</label>
            <textarea
              value={formData.content || ''}
              onChange={(e) => handleInputChange('content', e.target.value)}
              placeholder="Masukkan teks apa saja..."
              className="input min-h-[100px] resize-y"
              rows={4}
            />
          </div>
        )
      
      case 'wifi':
        return (
          <div className="space-y-4">
            <div>
              <label className="label">Nama Jaringan (SSID)</label>
              <input
                type="text"
                value={formData.ssid || ''}
                onChange={(e) => handleInputChange('ssid', e.target.value)}
                placeholder="Nama WiFi"
                className="input"
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                type="text"
                value={formData.password || ''}
                onChange={(e) => handleInputChange('password', e.target.value)}
                placeholder="Password WiFi"
                className="input"
              />
            </div>
            <div>
              <label className="label">Jenis Enkripsi</label>
              <select
                value={formData.encryption || 'WPA'}
                onChange={(e) => handleInputChange('encryption', e.target.value)}
                className="input"
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">Tanpa Password</option>
              </select>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.hidden || false}
                onChange={(e) => handleInputChange('hidden', e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">Jaringan Tersembunyi</span>
            </label>
          </div>
        )
      
      case 'vcard':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Nama Depan</label>
                <input
                  type="text"
                  value={formData.firstName || ''}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  placeholder="John"
                  className="input"
                />
              </div>
              <div>
                <label className="label">Nama Belakang</label>
                <input
                  type="text"
                  value={formData.lastName || ''}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  placeholder="Doe"
                  className="input"
                />
              </div>
            </div>
            <div>
              <label className="label">Organisasi / Perusahaan</label>
              <input
                type="text"
                value={formData.organization || ''}
                onChange={(e) => handleInputChange('organization', e.target.value)}
                placeholder="BPKAD"
                className="input"
              />
            </div>
            <div>
              <label className="label">Jabatan</label>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Manager"
                className="input"
              />
            </div>
            <div>
              <label className="label">Nomor Telepon</label>
              <input
                type="tel"
                value={formData.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="+62812345678"
                className="input"
              />
            </div>
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="email@example.com"
                className="input"
              />
            </div>
            <div>
              <label className="label">Website</label>
              <input
                type="url"
                value={formData.website || ''}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="https://example.com"
                className="input"
              />
            </div>
            <div>
              <label className="label">Alamat</label>
              <input
                type="text"
                value={formData.address || ''}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Jl. Contoh No. 123, Kota"
                className="input"
              />
            </div>
          </div>
        )
      
      case 'email':
        return (
          <div className="space-y-4">
            <div>
              <label className="label">Alamat Email</label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="email@example.com"
                className="input"
              />
            </div>
            <div>
              <label className="label">Subjek (Opsional)</label>
              <input
                type="text"
                value={formData.subject || ''}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                placeholder="Subjek email"
                className="input"
              />
            </div>
            <div>
              <label className="label">Isi Pesan (Opsional)</label>
              <textarea
                value={formData.body || ''}
                onChange={(e) => handleInputChange('body', e.target.value)}
                placeholder="Isi pesan..."
                className="input min-h-[80px] resize-y"
                rows={3}
              />
            </div>
          </div>
        )
      
      case 'sms':
        return (
          <div className="space-y-4">
            <div>
              <label className="label">Nomor Telepon</label>
              <input
                type="tel"
                value={formData.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="+62812345678"
                className="input"
              />
            </div>
            <div>
              <label className="label">Pesan (Opsional)</label>
              <textarea
                value={formData.message || ''}
                onChange={(e) => handleInputChange('message', e.target.value)}
                placeholder="Isi pesan SMS..."
                className="input min-h-[80px] resize-y"
                rows={3}
              />
            </div>
          </div>
        )
      
      case 'phone':
        return (
          <div>
            <label className="label">Nomor Telepon</label>
            <input
              type="tel"
              value={formData.phone || ''}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="+62812345678"
              className="input"
            />
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="space-y-4">
      {/* Type Selector */}
      <div>
        <label className="label">Jenis Data</label>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {dataTypes.map((type) => {
            const Icon = type.icon
            return (
              <button
                key={type.id}
                onClick={() => onTypeChange(type.id)}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                  selectedType === type.id
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 shadow-md'
                    : 'border-gray-200 dark:border-dark-border hover:border-blue-300 dark:hover:border-blue-700 text-gray-600 dark:text-gray-400'
                }`}
                title={type.description}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium text-center leading-tight">{type.label}</span>
              </button>
            )
          })}
        </div>
      </div>
      
      {/* Dynamic Form */}
      <div className="pt-2">
        {renderForm()}
      </div>
    </div>
  )
}

// Export helper function for generating QR value
export const generateQRValue = (type, data) => {
  switch (type) {
    case 'url':
    case 'text':
      return data.content || ''
    case 'wifi':
      return `WIFI:T:${data.encryption || 'WPA'};S:${data.ssid || ''};P:${data.password || ''};H:${data.hidden ? 'true' : 'false'};;`
    case 'vcard':
      return `BEGIN:VCARD
VERSION:3.0
N:${data.lastName || ''};${data.firstName || ''}
FN:${data.firstName || ''} ${data.lastName || ''}
ORG:${data.organization || ''}
TITLE:${data.title || ''}
TEL:${data.phone || ''}
EMAIL:${data.email || ''}
URL:${data.website || ''}
ADR:;;${data.address || ''}
END:VCARD`
    case 'email':
      let emailStr = `mailto:${data.email || ''}`
      const params = []
      if (data.subject) params.push(`subject=${encodeURIComponent(data.subject)}`)
      if (data.body) params.push(`body=${encodeURIComponent(data.body)}`)
      if (params.length) emailStr += `?${params.join('&')}`
      return emailStr
    case 'sms':
      return `sms:${data.phone || ''}${data.message ? `?body=${encodeURIComponent(data.message)}` : ''}`
    case 'phone':
      return `tel:${data.phone || ''}`
    default:
      return data.content || ''
  }
}
