'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { OtpInput } from '@/components/auth/otp-input'

interface ForgotPinVerifyProps {
  contact: string
  contactType: 'phone' | 'email'
  onNext: () => void
  onBack: () => void
}

export function ForgotPinVerify({ contact, contactType, onNext, onBack }: ForgotPinVerifyProps) {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (code.length === 6) {
      setLoading(true)
      setTimeout(() => {
        onNext()
        setLoading(false)
      }, 300)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30">
            <span className="text-3xl">✓</span>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white">Vérifiez votre identité</h2>
        <p className="text-slate-300 text-base">
          Nous avons envoyé un code de vérification à votre {contactType === 'email' ? 'email' : 'téléphone'}. Saisissez-le ci-dessous.
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex justify-center">
          <OtpInput 
            value={code}
            onChange={setCode}
            maxLength={6}
          />
        </div>
      </div>

      <Button 
        type="submit" 
        disabled={code.length !== 6 || loading}
        className="w-full bg-primary hover:bg-primary/90 text-white py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-primary/30 transition-all"
      >
        {loading ? 'Vérification...' : 'Valider'}
      </Button>

      <button
        type="button"
        onClick={onBack}
        className="w-full text-slate-400 hover:text-primary text-sm transition-colors"
      >
        ← Essayer un autre contact
      </button>
    </form>
  )
}
