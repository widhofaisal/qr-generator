import { useState, useEffect } from 'react'
import QRCodeGenerator from './components/QRCodeGenerator'
import Header from './components/Header'
import { Moon, Sun, Github, Heart } from 'lucide-react'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-dark-bg transition-colors duration-200">
      <Header />
      
      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white/90 dark:bg-dark-card/90 backdrop-blur-sm shadow-lg border border-gray-200 dark:border-dark-border hover:scale-110 hover:rotate-12 transition-all duration-300"
        aria-label="Toggle dark mode"
      >
        {darkMode ? (
          <Sun className="w-5 h-5 text-yellow-500" />
        ) : (
          <Moon className="w-5 h-5 text-indigo-600" />
        )}
      </button>

      <main className="flex-1 container mx-auto px-4 py-6 max-w-7xl">
        <QRCodeGenerator />
      </main>

      <footer className="border-t border-gray-200 dark:border-dark-border bg-white/50 dark:bg-dark-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
              <span>QR Generator</span>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <span>Buat QR Code profesional</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1">
                Made with <Heart className="w-3 h-3 text-red-500 animate-pulse" /> for BPKAD
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
