'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { OtpInput } from '@/components/auth/otp-input'
import { Checkbox } from '@/components/ui/checkbox'

interface SignupPinFormProps {
  phoneNumber: string
  onNext: () => void
  onBack: () => void
}

export function SignupPinForm({ phoneNumber, onNext, onBack }: SignupPinFormProps) {
  const [pin, setPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [termsAgreed, setTermsAgreed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<'create' | 'confirm'>('create')

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 'create') {
      setStep('confirm')
    } else if (pin === confirmPin && verificationCode) {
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
            <span className="text-3xl">🔒</span>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white">
          {step === 'create' ? 'Créer un code PIN' : 'Confirmer le code PIN'}
        </h2>
        <p className="text-slate-300 text-base">
          {step === 'create' 
            ? 'Créez un code PIN sécurisé à 4 chiffres'
            : 'Confirmez votre code PIN et entrez le code de vérification'}
        </p>
      </div>

      {step === 'create' ? (
        <div className="space-y-6">
          <div>
            <label className="text-sm text-slate-300 mb-3 block font-medium">Créer un code PIN à 4 chiffres</label>
            <div className="flex justify-center">
              <OtpInput 
                value={pin}
                onChange={setPin}
                maxLength={4}
                type="password"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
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
          <div>
            <label className="text-sm text-slate-300 mb-3 block font-medium">Code de vérification</label>
            <div className="flex justify-center">
              <OtpInput 
                value={verificationCode}
                onChange={setVerificationCode}
                maxLength={6}
              />
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-700/50 border border-slate-600">
            <Checkbox
              checked={termsAgreed}
              onCheckedChange={(checked) => setTermsAgreed(checked === true)}
              id="terms"
            />
            <label htmlFor="terms" className="text-sm text-slate-300 cursor-pointer">
              J'accepte les conditions d'utilisation
            </label>
          </div>
        </div>
      )}

      <Button 
        type="submit" 
        disabled={
          step === 'create' 
            ? pin.length !== 4 || loading
            : (pin !== confirmPin || !verificationCode || !termsAgreed || loading)
        }
        className="w-full bg-secondary hover:bg-secondary/90 text-white py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-secondary/30 transition-all"
      >
        {loading ? 'Création...' : step === 'create' ? 'Continuer' : 'Créer le compte'}
      </Button>

      {step === 'confirm' && (
        <button
          type="button"
          onClick={() => setStep('create')}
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
