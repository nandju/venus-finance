'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ForgotPinIdentify } from '@/components/auth/forgot-pin-identify'
import { ForgotPinVerify } from '@/components/auth/forgot-pin-verify'
import { ForgotPinReset } from '@/components/auth/forgot-pin-reset'
import { ForgotPinSuccess } from '@/components/auth/forgot-pin-success'

type ForgotPinStep = 'identify' | 'verify' | 'reset' | 'success'

export default function ForgotPinPage() {
  const [step, setStep] = useState<ForgotPinStep>('identify')
  const [contact, setContact] = useState('')
  const [contactType, setContactType] = useState<'phone' | 'email'>('phone')

  const handleIdentify = (value: string, type: 'phone' | 'email') => {
    setContact(value)
    setContactType(type)
    setStep('verify')
  }

  const handleVerify = () => {
    setStep('reset')
  }

  const handleReset = () => {
    setStep('success')
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-8 space-y-6 border border-slate-700/50 shadow-2xl">
        {step === 'identify' && (
          <ForgotPinIdentify onNext={handleIdentify} />
        )}

        {step === 'verify' && (
          <ForgotPinVerify 
            contact={contact}
            contactType={contactType}
            onNext={handleVerify}
            onBack={() => setStep('identify')}
          />
        )}

        {step === 'reset' && (
          <ForgotPinReset 
            onNext={handleReset}
            onBack={() => setStep('verify')}
          />
        )}

        {step === 'success' && (
          <ForgotPinSuccess />
        )}

        {/* Footer Links */}
        {step !== 'success' && (
          <div className="flex items-center justify-between pt-6 border-t border-slate-700/50">
            <Link href="/auth/login" className="text-sm text-slate-400 hover:text-primary transition-colors">
              ← Retour à la connexion
            </Link>
            <Link href="/auth/signup" className="text-sm text-secondary hover:text-secondary/80 hover:underline transition-colors">
              Créer un compte
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
