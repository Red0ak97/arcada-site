import { useState } from 'react'

function Projects() {
  const projects = [
    {
      title: 'Разработка проекта реставрации объекта культурного наследия «Дом, в котором жил А. С. Пушкин»',
      address: 'Республика Крым, городской округ Ялта, пгт. Гурзуф, набережная им. А. С. Пушкина, 3, литер «А»',
      buildYear: '1811',
      client: 'ГАУ РК «Дирекция»',
      realizationYear: 'Сентябрь 2024',
      specs: [
        'Площадь здания - 551,1 м²',
        'Строительный объём - 5038 м³',
        'Площадь земельного участка - 1609 м²'
      ],
      works: [
        'Комплекс научных исследований по определению исторического облика дома с целью воссоздания утраченных конструкций',
        'Полный перечень необходимых инженерных изысканий',
        'Определения прочностных характеристик всех несущих конструкций',
        'Разработка и утверждение специальных технических условий',
        'Разработка проекта реставрации и приспособления'
      ],
      img: 'https://picsum.photos/id/1015/800/600' // Замени на /images/pushkin-house.jpg
    },
    {
      title: 'Замена наружных инженерных сетей на объекте культурного наследия «Комплекс сооружений Воронцовского дворца (1830-1846 годы)»',
      address: 'Республика Крым, г. Алупка, ул. Дворцовое шоссе, д. 18',
      buildYear: '1830-1846',
      client: 'ГАУ РК «Дирекция»',
      realizationYear: 'Апрель 2024',
      specs: [
        'Площадь участка 38 га',
        'Площадь в границах проектирования 13,46 га',
        'Площадь застройки 7600 м²'
      ],
      works: [
        'Поливочный водопровод дворцового комплекса и парка',
        'Хозяйственно-питьевое водоснабжение и наружное пожаротушение',
        'Отведение хозяйственно-бытовых сточных вод от здания',
        'Отведение ливневых и талых вод с территории объекта'
      ],
      img: 'https://picsum.photos/id/201/800/600' // Замени на /images/vorontsov-networks.jpg
    },
    {
      title: 'Благоустройство территории объекта культурного наследия «Комплекс сооружений Воронцовского дворца (1830-1846 годы)»',
      address: 'Республика Крым, г. Алупка, ул. Дворцовое шоссе, д. 18',
      buildYear: '1830-1846',
      client: 'ГАУ РК «Дирекция»',
      realizationYear: 'Сентябрь 2024',
      specs: [
        'Площадь участка 38 га',
        'Площадь твердых покрытий 26000 м²',
        'Покрытия из асфальтобетона 20000 м²',
        'Покрытие из щебенки 6000 м²',
        'Площадь озеленения 17800 м²'
      ],
      works: [
        'Комплекс научных исследований по определению и воссозданию его исторического архитектурного облика',
        'Проектирование вертикальной планировки с понижением отметок и «раскрытием» нижних ступеней крылец и плит диабаза, находящихся под слоем асфальта и стенок существующих приямков',
        'Проектирование ж/б основания и новых покрытий из гранитной брусчатки и плитки',
        'Восстановление наружных лестниц, гранитных лотков и бордюров'
      ],
      img: 'https://picsum.photos/id/301/800/600' // Замени на /images/vorontsov-territory.jpg
    },
    {
      title: 'Капитальный ремонт здания МБОУ «Ялтинская средняя школа №10»',
      address: 'Республика Крым, г. Ялта, ул. Калинникова, 14',
      buildYear: 'Не указан',
      client: 'УКС администрации города Ялты',
      realizationYear: '2023',
      specs: [
        'Площадь здания - 3518,5 м²',
        'Строительный объём - 16299 м³',
        'Площадь кровли - 1940 м²',
        'Площадь фасада - 2455 м²'
      ],
      works: [
        'Капитальный ремонт и утепление фасада',
        'Проектирование дренажной системы',
        'Ремонт чердачного перекрытия',
        'Капитальный ремонт кровли',
        'Ремонт водосточной системы',
        'Гидроизоляция швов'
      ],
      img: 'https://picsum.photos/id/401/800/600' // Замени на /images/yalta-school.jpg
    }
  ]

  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold text-center mb-4">Наши проекты</h1>
      <p className="text-center text-xl text-gray-600 mb-16">Реализованные проекты по проектированию и реставрации в Республике Крым</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <div 
            key={i} 
            className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            <img 
              src={project.img} 
              alt={project.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-emerald-700 text-sm">{project.address}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Модальное окно */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-white max-w-4xl mx-4 p-8 rounded-3xl max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <button 
              className="float-right text-3xl text-gray-500 hover:text-gray-700"
              onClick={() => setSelectedProject(null)}
            >
              ✕
            </button>
            <h2 className="text-3xl font-bold mb-6">{selectedProject.title}</h2>
            
            <img 
              src={selectedProject.img} 
              alt={selectedProject.title}
              className="w-full h-96 object-cover rounded-2xl mb-8"
            />
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Основная информация</h3>
                <p><strong>Адрес:</strong> {selectedProject.address}</p>
                <p><strong>Год постройки:</strong> {selectedProject.buildYear}</p>
                <p><strong>Заказчик:</strong> {selectedProject.client}</p>
                <p><strong>Год реализации:</strong> {selectedProject.realizationYear}</p>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-4">Технико-экономические показатели</h3>
                <ul className="list-disc pl-5 space-y-2">
                  {selectedProject.specs.map((spec, j) => (
                    <li key={j}>{spec}</li>
                  ))}
                </ul>
              </div>
            </div>
            
            <h3 className="text-2xl font-semibold mt-8 mb-4">Выполненные работы</h3>
            <ul className="list-disc pl-5 space-y-2">
              {selectedProject.works.map((work, j) => (
                <li key={j}>{work}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default Projects