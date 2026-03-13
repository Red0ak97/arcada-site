import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Логотип и описание */}
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-emerald-700 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">А</div>
            <div>
              <span className="text-2xl font-bold text-white">АРКАДА</span>
              <p className="text-xs text-emerald-400 -mt-1">ПРОЕКТИРОВАНИЕ ЖИЛЫХ И ОБЩЕСТВЕННЫХ ЗДАНИЙ</p>
            </div>
          </Link>
          <p className="text-sm leading-relaxed">
            Полный цикл проектирования от концепции до авторского надзора. Работаем с объектами культурного наследия.
          </p>
        </div>

        {/* Навигация */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Быстрый доступ</h4>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/" className="hover:text-emerald-400 transition">Главная</Link>
            <Link to="/about" className="hover:text-emerald-400 transition">О компании</Link>
            <Link to="/projects" className="hover:text-emerald-400 transition">Проекты</Link>
            <Link to="/licenses" className="hover:text-emerald-400 transition">Лицензии</Link>
            <Link to="/contact" className="hover:text-emerald-400 transition">Контакты</Link>
          </div>
        </div>

        {/* Услуги */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Услуги</h4>
          <div className="flex flex-col gap-3 text-sm">
            <p>Генеральное проектирование</p>
            <p>Архитектурная концепция</p>
            <p>Проектная документация</p>
            <p>Авторский надзор</p>
            <p>Технический консультант</p>
          </div>
        </div>

        {/* Контакты */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Контакты</h4>
          <div className="space-y-3 text-sm">
            <p>📍 Республика Крым, г. Ялта</p>
            <p>📞 +7 (978) 066-99-19</p>
            <p>✉️ arkadaproject2020@mail.ru</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-xs text-gray-500">
        © 2026 ООО «АРКАДА». Все права защищены.
      </div>
    </footer>
  )
}

export default Footer