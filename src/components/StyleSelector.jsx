import { Grid3x3 } from 'lucide-react'

const styles = [
  { 
    value: 'rounded', 
    label: 'Rounded', 
    description: 'Sudut membulat',
    preview: (
      <div className="grid grid-cols-3 gap-0.5">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-current rounded-sm" />
        ))}
      </div>
    )
  },
  { 
    value: 'dots', 
    label: 'Dots', 
    description: 'Titik-titik bulat',
    preview: (
      <div className="grid grid-cols-3 gap-1">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-current rounded-full" />
        ))}
      </div>
    )
  },
  { 
    value: 'classy', 
    label: 'Classy', 
    description: 'Elegan klasik',
    preview: (
      <div className="grid grid-cols-3 gap-0.5">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-current" style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 50%, 80% 100%, 20% 100%, 0% 50%)' }} />
        ))}
      </div>
    )
  },
  { 
    value: 'classy-rounded', 
    label: 'Classy Rounded', 
    description: 'Elegan bulat',
    preview: (
      <div className="grid grid-cols-3 gap-0.5">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-current rounded-md" style={{ transform: 'rotate(45deg) scale(0.8)' }} />
        ))}
      </div>
    )
  },
  { 
    value: 'square', 
    label: 'Square', 
    description: 'Kotak solid',
    preview: (
      <div className="grid grid-cols-3 gap-0.5">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-current" />
        ))}
      </div>
    )
  },
  { 
    value: 'extra-rounded', 
    label: 'Extra Rounded', 
    description: 'Sangat bulat',
    preview: (
      <div className="grid grid-cols-3 gap-0.5">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-current rounded-full" style={{ transform: 'scale(0.9)' }} />
        ))}
      </div>
    )
  }
]

export default function StyleSelector({ value, onChange }) {
  return (
    <div>
      <label className="label flex items-center gap-2">
        <Grid3x3 className="w-4 h-4" />
        Gaya QR Code
      </label>
      <div className="grid grid-cols-3 gap-2">
        {styles.map((style) => (
          <button
            key={style.value}
            onClick={() => onChange(style.value)}
            className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 group ${
              value === style.value
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-md text-blue-600 dark:text-blue-400'
                : 'border-gray-200 dark:border-dark-border hover:border-blue-300 dark:hover:border-blue-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            <div className={`transition-transform group-hover:scale-110 ${value === style.value ? 'scale-110' : ''}`}>
              {style.preview}
            </div>
            <div className="text-center">
              <span className="text-xs font-semibold block">{style.label}</span>
              <span className="text-[10px] opacity-60">{style.description}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
