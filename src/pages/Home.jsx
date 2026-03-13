import { Link } from 'react-router-dom'

const featuredProjects = [
  {
    title: 'Дом А.С. Пушкина',
    subtitle: 'Гурзуф, 2024',
    desc: 'Реставрация объекта культурного наследия федерального значения',
    img: 'https://picsum.photos/id/1015/800/600' // ← заменишь на реальное фото из презентации
  },
  {
    title: 'Воронцовский дворец',
    subtitle: 'Алупка, 2024',
    desc: 'Замена наружных инженерных сетей + благоустройство территории',
    img: 'https://picsum.photos/id/201/800/600'
  },
  {
    title: 'Ялтинская школа №10',
    subtitle: 'Ялта, 2023',
    desc: 'Капитальный ремонт и утепление фасада',
    img: 'https://picsum.photos/id/301/800/600'
  }
]

function Home() {
  return (
    <>
      {/* Hero-секция — точь-в-точь как в презентации */}
      <section 
        className="h-screen bg-cover bg-center flex items-center relative"
        style={{ backgroundImage: "url('https://picsum.photos/id/1016/2000/1200')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-white text-center">
          <div className="inline-block bg-white/10 backdrop-blur-md px-8 py-3 rounded-3xl mb-8 text-sm tracking-widest">
            ООО «АРКАДА»
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-none mb-8">
            ПРОЕКТИРОВАНИЕ<br />ЖИЛЫХ И<br />ОБЩЕСТВЕННЫХ ЗДАНИЙ
          </h1>
          
          <p className="text-2xl md:text-3xl max-w-3xl mx-auto mb-12">
            Полный цикл от архитектурной концепции до авторского надзора.<br />
            Работаем с объектами культурного наследия и современными зданиями.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/projects"
              className="bg-white text-gray-900 px-12 py-5 rounded-2xl font-semibold text-xl hover:bg-gray-100 transition"
            >
              Наши проекты
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white px-12 py-5 rounded-2xl font-semibold text-xl hover:bg-white hover:text-gray-900 transition"
            >
              Получить консультацию
            </Link>
          </div>
        </div>
      </section>

      {/* Кратко о нас */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">Мы — ООО «АРКАДА»</h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Специализируемся на генеральном проектировании жилых и общественных зданий.<br />
            Рассчитываем нагрузки в SCAD, разрабатываем документацию в AutoCAD и ArchiCAD, сметы — в Grand Smeta.
          </p>
          <Link to="/about" className="mt-10 inline-block text-emerald-700 font-semibold text-lg hover:underline">
            Подробнее о компании →
          </Link>
        </div>
      </section>

      {/* Последние проекты */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-baseline mb-12">
            <h2 className="text-4xl font-bold">Последние реализованные проекты</h2>
            <Link to="/projects" className="text-emerald-700 font-medium hover:underline">Все проекты →</Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((project, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition">
                <img 
                  src={project.img} 
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-1">{project.title}</h3>
                  <p className="text-emerald-700 font-medium mb-3">{project.subtitle}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Призыв */}
      <section className="py-20 bg-emerald-700 text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6">Готовы к новому проекту?</h2>
          <p className="text-xl mb-10">Расскажите о задаче — ответим в течение 1 рабочего дня</p>
          <Link
            to="/contact"
            className="bg-white text-emerald-700 px-14 py-6 rounded-3xl font-bold text-xl inline-block hover:bg-gray-100 transition"
          >
            Заказать проектирование
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home