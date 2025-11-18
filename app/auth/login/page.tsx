'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LoginPhoneForm } from '@/components/auth/login-phone-form'
import { LoginPinForm } from '@/components/auth/login-pin-form'
import { LoginEmailForm } from '@/components/auth/login-email-form'
import { LoginSuccess } from '@/components/auth/login-success'

type LoginStep = 'phone' | 'pin' | 'email' | 'success'

export default function LoginPage() {
  const [step, setStep] = useState<LoginStep>('phone')
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [email, setEmail] = useState('')

  const handlePhoneNext = (phone: string) => {
    setPhoneNumber(phone)
    setStep('pin')
  }

  const handleEmailNext = (emailAddr: string) => {
    setEmail(emailAddr)
    setStep('email')
  }

  const handleSuccess = () => {
    setStep('success')
  }

  const switchMethod = (method: 'phone' | 'email') => {
    setLoginMethod(method)
    setStep('phone')
  }

  return (
    <div className="w-full max-w-md">
      {/* Tabs */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => switchMethod('phone')}
          className={`flex-1 py-3 px-4 rounded-t-xl font-medium transition-all ${
            loginMethod === 'phone'
              ? 'bg-slate-800/90 text-white border-b-2 border-primary shadow-lg'
              : 'bg-slate-800/50 text-slate-400 hover:text-slate-300 hover:bg-slate-800/70'
          }`}
        >
          Téléphone
        </button>
        <button
          onClick={() => switchMethod('email')}
          className={`flex-1 py-3 px-4 rounded-t-xl font-medium transition-all ${
            loginMethod === 'email'
              ? 'bg-slate-800/90 text-white border-b-2 border-primary shadow-lg'
              : 'bg-slate-800/50 text-slate-400 hover:text-slate-300 hover:bg-slate-800/70'
          }`}
        >
          Email
        </button>
      </div>

      {/* Forms */}
      <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-8 space-y-6 border border-slate-700/50 shadow-2xl">
        {loginMethod === 'phone' && (
          <>
            {step === 'phone' && (
              <LoginPhoneForm onNext={handlePhoneNext} />
            )}
            {step === 'pin' && (
              <LoginPinForm 
                phoneNumber={phoneNumber}
                onSuccess={handleSuccess}
                onBack={() => setStep('phone')}
              />
            )}
          </>
        )}

        {loginMethod === 'email' && (
          <>
            {step === 'phone' && (
              <LoginEmailForm onNext={handleEmailNext} />
            )}
            {step === 'email' && (
              <LoginPinForm 
                phoneNumber={email}
                isEmail
                onSuccess={handleSuccess}
                onBack={() => setStep('phone')}
              />
            )}
          </>
        )}

        {step === 'success' && <LoginSuccess />}

        {/* Footer Links */}
        {step !== 'success' && (
          <div className="flex items-center justify-between pt-6 border-t border-slate-700/50">
            <Link href="/auth/forgot-pin" className="text-sm text-primary hover:text-primary/80 hover:underline transition-colors">
              Code PIN oublié ?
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
