'use client'
import { useState } from 'react'

interface FormData {
  name: string
  industry: string
  style: string
}

export default function Home() {
  const [form, setForm] = useState<FormData>({ name: '', industry: '', style: '' })
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [email, setEmail] = useState('')
  const [subscribeLoading, setSubscribeLoading] = useState(false)
  const [subscribeSuccess, setSubscribeSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const generate = async () => {
    if (!form.name || !form.industry || !form.style) {
      setError('Wypełnij wszystkie pola')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      
      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error || 'Wystąpił błąd')
      }
      
      setResult(data.result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Wystąpił błąd podczas generowania')
    } finally {
      setLoading(false)
    }
  }

  const subscribe = async () => {
    if (!email) {
      alert('Wprowadź adres e-mail')
      return
    }

    setSubscribeLoading(true)
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      
      if (res.ok) {
        setSubscribeSuccess(true)
        setEmail('')
        setTimeout(() => setSubscribeSuccess(false), 3000)
      } else {
        alert('Wystąpił błąd podczas zapisywania')
      }
    } catch (err) {
      alert('Wystąpił błąd podczas zapisywania')
    } finally {
      setSubscribeLoading(false)
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(result)
      // Można dodać toast notification
    } catch (err) {
      console.error('Błąd kopiowania:', err)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🧠 AI Bio Generator
          </h1>
          <p className="text-gray-600">
            Wygeneruj profesjonalne bio w kilka sekund
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Imię
              </label>
              <input
                name="name"
                type="text"
                placeholder="np. Jan Kowalski"
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Branża
              </label>
              <input
                name="industry"
                type="text"
                placeholder="np. IT, Marketing, Finanse"
                value={form.industry}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Styl wypowiedzi
              </label>
              <select
                name="style"
                value={form.style}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              >
                <option value="">Wybierz styl</option>
                <option value="formalny">Formalny</option>
                <option value="kreatywny">Kreatywny</option>
                <option value="żartobliwy">Żartobliwy</option>
                <option value="profesjonalny">Profesjonalny</option>
                <option value="przyjazny">Przyjazny</option>
              </select>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generowanie...
                </span>
              ) : (
                '🚀 Generuj bio'
              )}
            </button>
          </div>
        </div>

        {result && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Wygenerowane bio:
            </h2>
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="text-gray-700 leading-relaxed">{result}</p>
            </div>
            <button
              onClick={copyToClipboard}
              className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              📋 Kopiuj do schowka
            </button>
          </div>
        )}

        {/* Sekcja Newsletter */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              📬 Zapisz się do newslettera
            </h2>
            <p className="text-gray-600">
              Otrzymuj darmowe porady, jak ulepszyć swoje bio i profil zawodowy
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Twój adres e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            />
            <button
              onClick={subscribe}
              disabled={subscribeLoading || subscribeSuccess}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 whitespace-nowrap"
            >
              {subscribeLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Zapisywanie...
                </span>
              ) : subscribeSuccess ? (
                '✅ Dziękujemy!'
              ) : (
                'Zapisz się'
              )}
            </button>
          </div>
          
          {subscribeSuccess && (
            <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-green-600 text-sm text-center">
                Dziękujemy! Sprawdź swoją skrzynkę e-mail.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
