'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface ForgotPinIdentifyProps {
  onNext: (value: string, type: 'phone' | 'email') => void
}

export function ForgotPinIdentify({ onNext }: ForgotPinIdentifyProps) {
  const [value, setValue] = useState('')
  const [type, setType] = useState<'phone' | 'email'>('phone')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (value.trim()) {
      setLoading(true)
      setTimeout(() => {
        onNext(value, type)
        setLoading(false)
      }, 300)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-tertiary/20 flex items-center justify-center border-2 border-tertiary/30">
            <span className="text-3xl">🔑</span>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white">Code PIN oublié ?</h2>
        <p className="text-slate-300 text-base">Saisissez les détails de votre compte pour réinitialiser votre code PIN.</p>
      </div>

      <div className="space-y-4">
        <div className="flex gap-3">
          <select 
            value={type}
            onChange={(e) => setType(e.target.value as 'phone' | 'email')}
            className="px-4 py-3 rounded-xl bg-slate-700/80 text-white border-2 border-slate-600 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          >
            <option value="phone">Téléphone</option>
            <option value="email">Email</option>
          </select>
          <Input
            type={type === 'email' ? 'email' : 'tel'}
            placeholder={type === 'email' ? 'Adresse email' : 'Numéro de téléphone'}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="flex-1 bg-slate-700/80 border-2 border-slate-600 text-white placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl py-3 transition-all"
          />
        </div>
      </div>

      <Button 
        type="submit" 
        disabled={!value.trim() || loading}
        className="w-full bg-primary hover:bg-primary/90 text-white py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-primary/30 transition-all"
      >
        {loading ? 'Envoi en cours...' : 'Envoyer le code de réinitialisation'}
      </Button>
    </form>
  )
}
