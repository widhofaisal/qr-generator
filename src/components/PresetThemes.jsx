import { Sparkles, Check } from 'lucide-react'
import { useState } from 'react'

const themes = [
  { name: 'Red Alert', foreground: '#ff0000', background: '#ffffff', dotsType: 'rounded' },
  { name: 'White Red', foreground: '#ffffff', background: '#ff0000', dotsType: 'rounded' },
  { name: 'Teal Punch', foreground: '#14b8a6', background: '#fdf4ff', dotsType: 'rounded' },
  { name: 'Indigo Burst', foreground: '#4f46e5', background: '#fef9c3', dotsType: 'classy' },
  { name: 'Emerald Lux', foreground: '#059669', background: '#fef7ee', dotsType: 'extra-rounded' },
  { name: 'Magenta Pop', foreground: '#db2777', background: '#f3f4f6', dotsType: 'rounded' },
  { name: 'Tangerine', foreground: '#f97316', background: '#1e3a8a', dotsType: 'dots' },
  { name: 'Violet Dream', foreground: '#a855f7', background: '#334155', dotsType: 'classy-rounded' },
  { name: 'Classic', foreground: '#000000', background: '#ffffff', dotsType: 'square' },
  { name: 'Modern', foreground: '#1a1a2e', background: '#ffffff', dotsType: 'rounded' },
  { name: 'Ocean', foreground: '#0077be', background: '#e6f3ff', dotsType: 'dots' },
  { name: 'Forest', foreground: '#2d5016', background: '#e8f5e9', dotsType: 'rounded' },
  { name: 'Sunset', foreground: '#d84315', background: '#fff3e0', dotsType: 'classy' },
  { name: 'Purple', foreground: '#6a1b9a', background: '#f3e5f5', dotsType: 'extra-rounded' },
  { name: 'Dark', foreground: '#ffffff', background: '#1a1a1a', dotsType: 'rounded' },
  { name: 'Neon', foreground: '#00ff00', background: '#000000', dotsType: 'dots' },
  { name: 'Rose', foreground: '#c2185b', background: '#fce4ec', dotsType: 'rounded' },
  { name: 'Cherry', foreground: '#c62828', background: '#ffebee', dotsType: 'classy-rounded' },
  { name: 'Gold', foreground: '#b8860b', background: '#fffef0', dotsType: 'classy' },
  { name: 'Navy', foreground: '#1a237e', background: '#e8eaf6', dotsType: 'rounded' },
  { name: 'Mint', foreground: '#00695c', background: '#e0f2f1', dotsType: 'dots' },
  { name: 'Coral', foreground: '#ff7043', background: '#fff8e1', dotsType: 'rounded' },
  { name: 'Cyber', foreground: '#00bcd4', background: '#000a12', dotsType: 'dots' },
  { name: 'Elegant', foreground: '#37474f', background: '#eceff1', dotsType: 'classy' }
]

export default function PresetThemes({ onApplyTheme, currentColors }) {
  const [selectedTheme, setSelectedTheme] = useState(null)

  const handleApply = (theme) => {
    setSelectedTheme(theme.name)
    onApplyTheme(theme)
  }

  const isSelected = (theme) => {
    return currentColors && 
           currentColors.foreground === theme.foreground && 
           currentColors.background === theme.background
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-yellow-500" />
        <span>Tema Preset</span>
        <span className="ml-auto text-xs font-normal text-gray-500 dark:text-gray-400">
          Klik untuk menerapkan
        </span>
      </h2>
      
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {themes.map((theme) => {
          const selected = isSelected(theme)
          return (
            <button
              key={theme.name}
              onClick={() => handleApply(theme)}
              className={`group relative aspect-square rounded-xl overflow-hidden border-2 transition-all hover:scale-105 hover:shadow-lg ${
                selected 
                  ? 'border-blue-500 ring-2 ring-blue-300 ring-offset-2' 
                  : 'border-gray-200 dark:border-dark-border hover:border-blue-400'
              }`}
              style={{ backgroundColor: theme.background }}
              title={theme.name}
            >
              {/* QR Preview Pattern */}
              <div className="absolute inset-0 flex items-center justify-center p-1.5">
                <div className="grid grid-cols-3 gap-0.5 w-full h-full p-1">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className={`${
                        theme.dotsType === 'dots' ? 'rounded-full' : 
                        theme.dotsType === 'rounded' || theme.dotsType === 'extra-rounded' ? 'rounded-sm' : ''
                      } ${i % 2 === 0 ? 'opacity-100' : 'opacity-60'}`}
                      style={{ backgroundColor: theme.foreground }}
                    />
                  ))}
                </div>
              </div>

              {/* Selected Check */}
              {selected && (
                <div className="absolute top-0.5 right-0.5 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
              )}

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white text-[10px] py-1.5 px-1 opacity-0 group-hover:opacity-100 transition-opacity text-center font-medium">
                {theme.name}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
