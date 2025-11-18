'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function SignupOnboarding() {
  return (
    <div className="text-center space-y-6">
      <div className="space-y-3">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30">
            <span className="text-3xl">📝</span>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white">Complétez votre profil</h2>
        <p className="text-slate-300 text-base">Souhaitez-vous saisir vos informations supplémentaires maintenant ?</p>
      </div>

      <div className="pt-4">
        <div className="w-full h-40 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 flex items-center justify-center mb-6">
          <span className="text-5xl">📋</span>
        </div>
      </div>

      <div className="space-y-3">
        <Button className="w-full bg-primary hover:bg-primary/90 text-white py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-primary/30 transition-all">
          Saisir mes informations
        </Button>

        <Button variant="outline" className="w-full border-2 border-slate-600 text-white hover:bg-slate-700/50 py-6 rounded-xl text-base font-semibold transition-all">
          Plus tard
        </Button>
      </div>
    </div>
  )
}
