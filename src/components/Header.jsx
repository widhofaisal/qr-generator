import { QrCode, Zap, Shield, Smartphone } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 dark:from-blue-800 dark:via-purple-900 dark:to-indigo-900">
      {/* Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255,255,255,0.3) 2px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}
      />
      
      <div className="relative container mx-auto px-4 py-8 md:py-10 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
          {/* Logo & Title */}
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30 shadow-xl">
              <QrCode className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                QR Generator
              </h1>
              <p className="text-blue-100 mt-0.5 text-xs md:text-sm">
                Buat QR Code profesional dalam hitungan detik
              </p>
            </div>
          </div>
          
          {/* Feature Badges */}
          <div className="flex flex-wrap gap-2 md:gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white text-xs md:text-sm">
              <Zap className="w-3.5 h-3.5 md:w-4 md:h-4 text-yellow-300" />
              <span>Instan</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white text-xs md:text-sm">
              <Shield className="w-3.5 h-3.5 md:w-4 md:h-4 text-green-300" />
              <span>High Quality</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white text-xs md:text-sm">
              <Smartphone className="w-3.5 h-3.5 md:w-4 md:h-4 text-blue-300" />
              <span>Scannable</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Curve */}
      <div className="h-6 md:h-8 bg-gray-50 dark:bg-dark-bg" style={{ 
        clipPath: 'ellipse(75% 100% at 50% 100%)' 
      }} />
    </header>
  )
}
