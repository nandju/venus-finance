'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { OtpInput } from '@/components/auth/otp-input'

interface LoginPinFormProps {
  phoneNumber: string
  isEmail?: boolean
  onSuccess: () => void
  onBack: () => void
}

export function LoginPinForm({ phoneNumber, isEmail, onSuccess, onBack }: LoginPinFormProps) {
  const [pin, setPin] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (pin.length === 4) {
      setLoading(true)
      setTimeout(() => {
        onSuccess()
        setLoading(false)
      }, 300)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30">
            <span className="text-3xl">🔐</span>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white">Entrez votre code PIN</h2>
        <p className="text-slate-300 text-base">
          Nous avons envoyé un code à {isEmail ? 'votre email' : 'votre téléphone'}. Vérifiez vos {isEmail ? 'emails' : 'messages'}.
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex justify-center">
          <OtpInput 
            value={pin}
            onChange={setPin}
            maxLength={4}
          />
        </div>
      </div>

      <Button 
        type="submit" 
        disabled={pin.length !== 4 || loading}
        className="w-full bg-primary hover:bg-primary/90 text-white py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-primary/30 transition-all"
      >
        {loading ? 'Vérification...' : 'Confirmer'}
      </Button>

      <button
        type="button"
        onClick={onBack}
        className="w-full text-slate-400 hover:text-primary text-sm transition-colors"
      >
        ← Changer de {isEmail ? 'email' : 'téléphone'}
      </button>
    </form>
  )
}
