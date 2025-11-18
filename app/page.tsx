'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Shield, Users, TrendingUp } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="max-w-2xl w-full space-y-8">
          {/* Header with Logo Space */}
          <div className="text-center space-y-4">
            {/* Logo Placeholder */}
            <div className="flex justify-center mb-6">
              <div className="w-32 h-32 rounded-2xl bg-white/10 backdrop-blur-sm border-2 border-primary/30 flex items-center justify-center shadow-lg">
                <span className="text-4xl font-bold text-primary">LOGO</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white">Bienvenue</h1>
            <p className="text-lg text-slate-300">Épargnez ensemble, grandissez ensemble</p>
          </div>

          {/* Feature Images */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="relative h-32 rounded-xl overflow-hidden border-2 border-primary/30 shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-primary/10 flex items-center justify-center">
                <Shield className="w-12 h-12 text-primary" />
              </div>
            </div>
            <div className="relative h-32 rounded-xl overflow-hidden border-2 border-secondary/30 shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 to-secondary/10 flex items-center justify-center">
                <Users className="w-12 h-12 text-secondary" />
              </div>
            </div>
            <div className="relative h-32 rounded-xl overflow-hidden border-2 border-primary/30 shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-primary/10 flex items-center justify-center">
                <TrendingUp className="w-12 h-12 text-primary" />
              </div>
            </div>
          </div>

          {/* Navigation Cards */}
          <div className="space-y-4">
            <Link href="/auth/login" 
              className="group flex items-center justify-between w-full p-6 rounded-xl bg-slate-800/80 backdrop-blur-sm hover:bg-slate-700/90 border-2 border-slate-700 hover:border-primary transition-all shadow-lg hover:shadow-primary/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-white text-lg">Se connecter</p>
                  <p className="text-sm text-slate-400">Accédez à votre compte</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors" />
            </Link>

            <Link href="/auth/signup" 
              className="group flex items-center justify-between w-full p-6 rounded-xl bg-slate-800/80 backdrop-blur-sm hover:bg-slate-700/90 border-2 border-slate-700 hover:border-secondary transition-all shadow-lg hover:shadow-secondary/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/30 transition-colors">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold text-white text-lg">Créer un compte</p>
                  <p className="text-sm text-slate-400">Rejoignez notre communauté</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-secondary transition-colors" />
            </Link>

            <Link href="/auth/forgot-pin" 
              className="group flex items-center justify-between w-full p-6 rounded-xl bg-slate-800/80 backdrop-blur-sm hover:bg-slate-700/90 border-2 border-slate-700 hover:border-tertiary transition-all shadow-lg hover:shadow-tertiary/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-tertiary/20 flex items-center justify-center group-hover:bg-tertiary/30 transition-colors">
                  <Shield className="w-6 h-6 text-tertiary" />
                </div>
                <div>
                  <p className="font-semibold text-white text-lg">Réinitialiser le code PIN</p>
                  <p className="text-sm text-slate-400">Vous avez oublié votre code ?</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-tertiary transition-colors" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
