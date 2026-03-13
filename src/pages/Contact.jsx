import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Спасибо, ${formData.name}! Мы свяжемся с вами в течение 2 часов.`)
    setFormData({ name: '', phone: '', message: '' })
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold text-center mb-4">Связаться с нами</h1>
      <p className="text-center text-xl text-gray-600 mb-12">Ответим в течение 2 часов</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          placeholder="Ваше имя"
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
          className="w-full px-6 py-4 rounded-2xl border focus:outline-none focus:border-blue-600"
          required
        />
        
        <input
          type="tel"
          placeholder="Телефон"
          value={formData.phone}
          onChange={e => setFormData({...formData, phone: e.target.value})}
          className="w-full px-6 py-4 rounded-2xl border focus:outline-none focus:border-blue-600"
          required
        />
        
        <textarea
          placeholder="Опишите вашу задачу"
          value={formData.message}
          onChange={e => setFormData({...formData, message: e.target.value})}
          rows="6"
          className="w-full px-6 py-4 rounded-2xl border focus:outline-none focus:border-blue-600"
          required
        />
        
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-5 rounded-2xl font-semibold text-xl hover:bg-blue-700 transition"
        >
          Отправить заявку
        </button>
      </form>
    </div>
  )
}

export default Contact