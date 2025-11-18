'use client'

import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

interface SignupSuccessProps {
  onNext: () => void
}

export function SignupSuccess({ onNext }: SignupSuccessProps) {
  return (
    <div className="text-center space-y-6">
      <div className="flex justify-center">
        <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center border-2 border-secondary/30 shadow-lg">
          <Check className="w-12 h-12 text-secondary" />
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-3xl font-bold text-white">Compte créé !</h2>
        <p className="text-slate-300 text-base">Votre compte a été créé avec succès. Vous pouvez maintenant continuer.</p>
      </div>

      <div className="pt-4">
        <div className="w-full h-32 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/20 border-2 border-secondary/30 flex items-center justify-center">
          <span className="text-4xl">✨</span>
        </div>
      </div>

      <Button 
        onClick={onNext}
        className="w-full bg-secondary hover:bg-secondary/90 text-white py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-secondary/30 transition-all"
      >
        Continuer la configuration
      </Button>
    </div>
  )
}
