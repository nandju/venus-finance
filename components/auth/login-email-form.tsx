'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface LoginEmailFormProps {
  onNext: (email: string) => void
}

export function LoginEmailForm({ onNext }: LoginEmailFormProps) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setLoading(true)
      setTimeout(() => {
        onNext(email)
        setLoading(false)
      }, 300)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30">
            <span className="text-3xl">✉️</span>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white">Connexion par email</h2>
        <p className="text-slate-300 text-base">Saisissez votre adresse email pour continuer.</p>
      </div>

      <Input
        type="email"
        placeholder="Adresse email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="bg-slate-700/80 border-2 border-slate-600 text-white placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl py-3 transition-all"
      />

      <Button 
        type="submit" 
        disabled={!email.trim() || loading}
        className="w-full bg-primary hover:bg-primary/90 text-white py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-primary/30 transition-all"
      >
        {loading ? 'Envoi en cours...' : 'Continuer'}
      </Button>
    </form>
  )
}
