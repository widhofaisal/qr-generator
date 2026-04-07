import { Square, Circle } from 'lucide-react'

const cornerSquareStyles = [
  { value: 'square', label: 'Kotak', preview: 'border-0' },
  { value: 'extra-rounded', label: 'Bulat', preview: 'rounded-lg' },
  { value: 'dot', label: 'Titik', preview: 'rounded-full' }
]

const cornerDotStyles = [
  { value: 'square', label: 'Kotak', preview: 'border-0' },
  { value: 'dot', label: 'Titik', preview: 'rounded-full' }
]

export default function CornerStyleSelector({ 
  cornerSquareType, 
  cornerDotType, 
  onCornerSquareChange, 
  onCornerDotChange 
}) {
  return (
    <div className="space-y-4">
      {/* Corner Square Style */}
      <div>
        <label className="label flex items-center gap-2">
          <Square className="w-4 h-4" />
          Gaya Sudut Luar
        </label>
        <div className="grid grid-cols-3 gap-2">
          {cornerSquareStyles.map((style) => (
            <button
              key={style.value}
              onClick={() => onCornerSquareChange(style.value)}
              className={`p-3 rounded-lg border-2 transition-all flex flex-col items-center gap-2 ${
                cornerSquareType === style.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-md'
                  : 'border-gray-200 dark:border-dark-border hover:border-blue-300'
              }`}
            >
              <div className={`w-8 h-8 bg-gray-800 dark:bg-white ${style.preview}`} />
              <span className="text-xs font-medium">{style.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Corner Dot Style */}
      <div>
        <label className="label flex items-center gap-2">
          <Circle className="w-4 h-4" />
          Gaya Sudut Dalam
        </label>
        <div className="grid grid-cols-2 gap-2">
          {cornerDotStyles.map((style) => (
            <button
              key={style.value}
              onClick={() => onCornerDotChange(style.value)}
              className={`p-3 rounded-lg border-2 transition-all flex flex-col items-center gap-2 ${
                cornerDotType === style.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-md'
                  : 'border-gray-200 dark:border-dark-border hover:border-blue-300'
              }`}
            >
              <div className={`w-5 h-5 bg-gray-800 dark:bg-white ${style.preview}`} />
              <span className="text-xs font-medium">{style.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
