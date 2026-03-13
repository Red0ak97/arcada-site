import { Link } from 'react-router-dom' // Добавь, если нет

function Licenses() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold text-center mb-4">Лицензии и сертификаты</h1>
      <p className="text-center text-xl text-gray-600 mb-16">
        Мы осуществляем свою деятельность на основании официальных документов. Все лицензии действительны и доступны для проверки.
      </p>

      <div className="grid md:grid-cols-2 gap-10 mb-16">
        <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition text-center">
          <div className="text-7xl mb-6 text-emerald-700">📜</div>
          <h2 className="text-3xl font-bold mb-4">Выписка из реестра членов саморегулируемой организации</h2>
          <p className="text-gray-700 text-lg mb-4">№ВРОП-9104029071/02 от 02.02.2022</p>
          <p className="text-gray-600">Позволяет выполнять проектирование жилых и общественных зданий в соответствии с нормами СРО.</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition text-center">
          <div className="text-7xl mb-6 text-emerald-700">🏛️</div>
          <h2 className="text-3xl font-bold mb-4">Лицензия на осуществление деятельности по сохранению объектов культурного наследия</h2>
          <p className="text-gray-700 text-lg mb-4">№ МКРФ21750 от 02.12.2021</p>
          <p className="text-gray-600">Выдана Министерством культуры РФ для работы с памятниками истории и культуры народов Российской Федерации.</p>
        </div>
      </div>

      <div className="text-center">
        <p className="text-lg text-gray-700 mb-8">Все документы соответствуют требованиям законодательства РФ. Можем предоставить сканы по запросу.</p>
        <Link 
          to="/contact" 
          className="bg-emerald-700 text-white px-10 py-4 rounded-2xl font-semibold hover:bg-emerald-800 transition"
        >
          Запросить копии лицензий
        </Link>
      </div>
    </div>
  )
}

export default Licenses