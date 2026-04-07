import { useState } from 'react'
import { ChevronDown, ChevronUp, Pipette } from 'lucide-react'

const presetColors = [
  // Row 1 - Grayscale
  '#000000', '#333333', '#666666', '#999999', '#CCCCCC', '#FFFFFF',
  // Row 2 - Blues
  '#0066CC', '#0099FF', '#3366FF', '#6699FF', '#00CCFF', '#003366',
  // Row 3 - Reds/Pinks
  '#CC0000', '#FF3333', '#FF6666', '#FF0066', '#CC0066', '#990033',
  // Row 4 - Greens
  '#006633', '#009933', '#33CC33', '#66FF66', '#00CC99', '#003322',
  // Row 5 - Purples
  '#6600CC', '#9933FF', '#CC66FF', '#9966CC', '#663399', '#330066',
  // Row 6 - Others
  '#FF6600', '#FFCC00', '#FFFF00', '#00FFCC', '#660033', '#333366'
]

export default function ColorPicker({ label, color, onChange }) {
  const [showPresets, setShowPresets] = useState(false)
  
  return (
    <div className="space-y-2">
      <label className="label flex items-center gap-2">
        <Pipette className="w-4 h-4" />
        {label}
      </label>
      
      {/* Color Input Row */}
      <div className="flex gap-2">
        <div className="relative">
          <input
            type="color"
            value={color}
            onChange={(e) => onChange(e.target.value)}
            className="w-12 h-12 rounded-lg cursor-pointer border-2 border-gray-300 dark:border-dark-border hover:border-blue-500 transition-colors appearance-none"
            style={{ backgroundColor: color }}
          />
          <div 
            className="absolute inset-0 rounded-lg pointer-events-none"
            style={{ 
              boxShadow: `0 0 0 2px ${color}20, inset 0 0 0 1px rgba(255,255,255,0.3)`
            }}
          />
        </div>
        <input
          type="text"
          value={color}
          onChange={(e) => {
            const value = e.target.value
            if (/^#[0-9A-Fa-f]{0,6}$/.test(value)) {
              onChange(value)
            }
          }}
          className="input flex-1 font-mono text-sm uppercase tracking-wider"
          placeholder="#000000"
          maxLength={7}
        />
      </div>
      
      {/* Preset Toggle */}
      <button
        onClick={() => setShowPresets(!showPresets)}
        className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline"
      >
        {showPresets ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        {showPresets ? 'Sembunyikan' : 'Lihat'} warna preset
      </button>
      
      {/* Preset Colors Grid */}
      {showPresets && (
        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg animate-fadeIn">
          <div className="grid grid-cols-6 gap-1.5">
            {presetColors.map((presetColor, index) => (
              <button
                key={index}
                onClick={() => onChange(presetColor)}
                className={`w-full aspect-square rounded-md border-2 transition-all hover:scale-110 ${
                  color.toLowerCase() === presetColor.toLowerCase()
                    ? 'border-blue-500 ring-2 ring-blue-300 ring-offset-1'
                    : 'border-transparent hover:border-gray-400'
                }`}
                style={{ backgroundColor: presetColor }}
                title={presetColor}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
