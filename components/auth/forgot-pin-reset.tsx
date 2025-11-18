'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { OtpInput } from '@/components/auth/otp-input'

interface ForgotPinResetProps {
  onNext: () => void
  onBack: () => void
}

export function ForgotPinReset({ onNext, onBack }: ForgotPinResetProps) {
  const [newPin, setNewPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<'enter' | 'confirm'>('enter')

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 'enter') {
      setStep('confirm')
    } else if (newPin === confirmPin) {
      setLoading(true)
      setTimeout(() => {
        onNext()
        setLoading(false)
      }, 300)
    }
  }

  return (
    <form onSubmit={handleNext} className="space-y-6">
      <div className="space-y-3 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30">
            <span className="text-3xl">🔐</span>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white">
          {step === 'enter' ? 'Nouveau code PIN' : 'Confirmer le code PIN'}
        </h2>
        <p className="text-slate-300 text-base">
          {step === 'enter' 
            ? 'Créez un nouveau code PIN à 4 chiffres pour votre compte'
            : 'Confirmez votre nouveau code PIN'}
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <label className="text-sm text-slate-300 mb-3 block font-medium">Nouveau code PIN</label>
          <div className="flex justify-center">
            <OtpInput 
              value={newPin}
              onChange={setNewPin}
              maxLength={4}
              type="password"
            />
          </div>
        </div>
        
        {step === 'confirm' && (
          <div>
            <label className="text-sm text-slate-300 mb-3 block font-medium">Confirmer le code PIN</label>
            <div className="flex justify-center">
              <OtpInput 
                value={confirmPin}
                onChange={setConfirmPin}
                maxLength={4}
                type="password"
              />
            </div>
          </div>
        )}
      </div>

      <Button 
        type="submit" 
        disabled={
          step === 'enter'
            ? newPin.length !== 4 || loading
            : (newPin !== confirmPin || loading)
        }
        className="w-full bg-primary hover:bg-primary/90 text-white py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-primary/30 transition-all"
      >
        {loading ? 'Enregistrement...' : step === 'enter' ? 'Continuer' : 'Enregistrer le code PIN'}
      </Button>

      {step === 'confirm' && (
        <button
          type="button"
          onClick={() => setStep('enter')}
          className="w-full text-slate-400 hover:text-primary text-sm transition-colors"
        >
          ← Modifier le code PIN
        </button>
      )}

      <button
        type="button"
        onClick={onBack}
        className="w-full text-slate-400 hover:text-primary text-sm transition-colors"
      >
        ← Retour
      </button>
    </form>
  )
}
