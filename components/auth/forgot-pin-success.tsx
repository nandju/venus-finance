'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

export function ForgotPinSuccess() {
  return (
    <div className="text-center space-y-6">
      <div className="flex justify-center">
        <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center border-2 border-secondary/30 shadow-lg">
          <Check className="w-12 h-12 text-secondary" />
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-3xl font-bold text-white">Code PIN réinitialisé !</h2>
        <p className="text-slate-300 text-base">Votre code PIN a été réinitialisé. Vous pouvez maintenant vous connecter avec votre nouveau code PIN.</p>
      </div>

      <div className="pt-4">
        <div className="w-full h-32 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/20 border-2 border-secondary/30 flex items-center justify-center">
          <span className="text-4xl">✅</span>
        </div>
      </div>

      <Link href="/auth/login">
        <Button className="w-full bg-secondary hover:bg-secondary/90 text-white py-6 rounded-xl text-base font-semibold shadow-lg hover:shadow-secondary/30 transition-all">
          Se connecter
        </Button>
      </Link>
    </div>
  )
}
