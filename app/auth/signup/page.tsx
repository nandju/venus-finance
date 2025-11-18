'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SignupPhoneForm } from '@/components/auth/signup-phone-form'
import { SignupPinForm } from '@/components/auth/signup-pin-form'
import { SignupSuccess } from '@/components/auth/signup-success'
import { SignupOnboarding } from '@/components/auth/signup-onboarding'

type SignupStep = 'phone' | 'pin' | 'success' | 'onboarding'

export default function SignupPage() {
  const [step, setStep] = useState<SignupStep>('phone')
  const [phoneNumber, setPhoneNumber] = useState('')

  const handlePhoneNext = (phone: string) => {
    setPhoneNumber(phone)
    setStep('pin')
  }

  const handlePinNext = () => {
    setStep('success')
  }

  const handleSuccessNext = () => {
    setStep('onboarding')
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-8 space-y-6 border border-slate-700/50 shadow-2xl">
        {step === 'phone' && (
          <SignupPhoneForm onNext={handlePhoneNext} />
        )}

        {step === 'pin' && (
          <SignupPinForm 
            phoneNumber={phoneNumber}
            onNext={handlePinNext}
            onBack={() => setStep('phone')}
          />
        )}

        {step === 'success' && (
          <SignupSuccess onNext={handleSuccessNext} />
        )}

        {step === 'onboarding' && (
          <SignupOnboarding />
        )}

        {/* Footer Links */}
        {step !== 'success' && step !== 'onboarding' && (
          <div className="flex items-center justify-between pt-6 border-t border-slate-700/50">
            <p className="text-sm text-slate-400">
              Vous avez déjà un compte ?
            </p>
            <Link href="/auth/login" className="text-sm text-primary hover:text-primary/80 hover:underline font-medium transition-colors">
              Se connecter
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
