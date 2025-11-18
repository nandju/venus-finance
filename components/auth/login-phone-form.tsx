'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface LoginPhoneFormProps {
  onNext: (phone: string) => void
}

export function LoginPhoneForm({ onNext }: LoginPhoneFormProps) {
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (phone.trim()) {
      setLoading(true)
      setTimeout(() => {
        onNext(phone)
        setLoading(false)
      }, 300)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30">
            <span className="text-3xl">📱</span>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white">Bon retour !</h2>
        <p className="text-slate-300 text-base">Saisissez votre numéro de téléphone. Nous vous enverrons un code à 6 chiffres.</p>
      </div>

      <div className="space-y-4">
        <div className="flex gap-3">
          <select className="px-4 py-3 rounded-xl bg-slate-700/80 text-white border-2 border-slate-600 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
            <option>+225</option>
            <option>+33</option>
            <option>+1</option>
            <option>+44</option>
          </select>
          <Input
            type="tel"
            placeholder="Numéro de téléphone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="flex-1 bg-slate-700/80 border-2 border-slate-600 text-white placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl py-3 transition-all"
          />
        </div>
      </div>

      <Button 
        type="submit" 
        disabled={!phone.trim() || loading}
        className="w-full bg-primary hover:bg-primary/90 text-white py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-primary/30 transition-all"
      >
        {loading ? 'Envoi en cours...' : 'Continuer'}
      </Button>
    </form>
  )
}
