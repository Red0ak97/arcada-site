import { useState } from 'react'
import { Link } from 'react-router-dom'

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Главная', path: '/' },
    { name: 'О компании', path: '/about' },
    { name: 'Проекты', path: '/projects' },
    { name: 'Лицензии', path: '/licenses' },
    { name: 'Контакты', path: '/contact' },
  ]

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Логотип АРКАДА */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-11 h-11 bg-emerald-700 rounded-2xl flex items-center justify-center text-white font-bold text-3xl">А</div>
          <div>
            <span className="text-3xl font-bold tracking-tight text-gray-900">АРКАДА</span>
            <p className="text-[10px] text-emerald-600 -mt-1 font-medium">ПРОЕКТИРОВАНИЕ ЖИЛЫХ И ОБЩЕСТВЕННЫХ ЗДАНИЙ</p>
          </div>
        </Link>

        {/* Десктопная навигация */}
        <nav className="hidden md:flex items-center gap-9 text-base font-medium">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className="hover:text-emerald-700 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Кнопка контактов */}
        <Link
          to="/contact"
          className="hidden md:block bg-emerald-700 text-white px-8 py-3.5 rounded-2xl font-semibold hover:bg-emerald-800 transition"
        >
          Связаться с нами
        </Link>

        {/* Мобильное меню */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-3xl text-gray-700"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Мобильное меню */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-6 py-8">
          <nav className="flex flex-col gap-6 text-lg">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="hover:text-emerald-700"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-emerald-700 text-white text-center py-4 rounded-2xl font-semibold mt-4"
            >
              Связаться с нами
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header