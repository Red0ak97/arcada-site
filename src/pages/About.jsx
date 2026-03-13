import { Link } from 'react-router-dom'

function About() {
  const services = [
    { title: 'Генеральное проектирование', desc: 'Полный цикл от идеи до реализации.' },
    { title: 'Разработка архитектурной концепции', desc: 'Создание уникального облика здания.' },
    { title: 'Подготовка данных для получения ТУ', desc: 'Сбор и оформление технических условий.' },
    { title: 'Выполнение проектной и рабочей документации', desc: 'Детальные чертежи и расчёты.' },
    { title: 'Снятие замечаний надзорных органов', desc: 'Корректировка под требования экспертизы.' },
    { title: 'Осуществление авторского надзора', desc: 'Контроль за строительством на объекте.' },
    { title: 'Осуществление функции технического консультанта', desc: 'Экспертная поддержка на всех этапах.' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Заголовок */}
      <h1 className="text-5xl font-bold text-center mb-4">О компании ООО «АРКАДА»</h1>
      <p className="text-center text-xl text-gray-600 mb-16 max-w-3xl mx-auto">
        Специализируемся на проектировании жилых и общественных зданий, включая объекты культурного наследия. Работаем с 2020 года в Республике Крым.
      </p>

      {/* Услуги */}
      <section className="mb-20">
        <h2 className="text-4xl font-bold text-center mb-12">Направления деятельности</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition">
              <div className="text-5xl mb-4 text-emerald-700">🏗️</div> {/* Иконка-заглушка, потом замени на lucide-react */}
              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-center text-lg text-gray-700 max-w-4xl mx-auto">
          Воздействия и нагрузки рассчитываем в SCAD. Документацию разрабатываем согласно ГОСТ и СП в AutoCAD, ArchiCAD. Сметную документацию разрабатываем в программе Гранд Смета.
        </p>
      </section>

      {/* Лицензии (кратко, с ссылкой на полную страницу) */}
      <section className="py-16 bg-gray-50 rounded-3xl">
        <h2 className="text-4xl font-bold text-center mb-12">Мы работаем на основании</h2>
        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-3xl shadow text-center">
            <div className="text-6xl mb-6 text-emerald-700">📜</div>
            <h3 className="text-2xl font-bold mb-4">Выписка из реестра СРО</h3>
            <p className="text-gray-600">№ВРОП-9104029071/02 от 02.02.2022</p>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow text-center">
            <div className="text-6xl mb-6 text-emerald-700">🏛️</div>
            <h3 className="text-2xl font-bold mb-4">Лицензия на объекты культурного наследия</h3>
            <p className="text-gray-600">№ МКРФ21750 от 02.12.2021</p>
          </div>
        </div>
        <div className="text-center mt-12">
          <Link to="/licenses" className="text-emerald-700 font-semibold text-lg hover:underline">
            Подробнее о лицензиях и сертификатах →
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About