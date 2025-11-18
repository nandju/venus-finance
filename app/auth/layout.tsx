'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen relative z-10">
        {/* Left Panel - Info Section */}
        <div className="hidden lg:flex flex-col items-center justify-between p-8 relative overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-secondary/10 to-transparent"></div>
          
          {/* Logo Space */}
          <div className="relative z-10 text-center space-y-4 mt-8">
            <div className="flex justify-center mb-6">
              <div className="w-32 h-32 rounded-2xl bg-white/10 backdrop-blur-sm border-2 border-primary/30 flex items-center justify-center shadow-lg">
                <span className="text-4xl font-bold text-primary">LOGO</span>
              </div>
            </div>
            <h2 className="text-4xl font-bold text-white">Bienvenue</h2>
            <p className="text-lg text-slate-300">Épargnez ensemble, grandissez ensemble</p>
          </div>

          {/* Image Gallery */}
          <div className="relative z-10 w-full max-w-md space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-48 rounded-xl overflow-hidden border-2 border-primary/30 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-primary/10 flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="text-4xl">🔒</div>
                    <p className="text-white text-sm font-medium">Sécurisé</p>
                  </div>
                </div>
              </div>
              <div className="relative h-48 rounded-xl overflow-hidden border-2 border-secondary/30 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 to-secondary/10 flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="text-4xl">👥</div>
                    <p className="text-white text-sm font-medium">Communauté</p>
                  </div>
                </div>
              </div>
              <div className="relative h-48 rounded-xl overflow-hidden border-2 border-primary/30 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-primary/10 flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="text-4xl">📈</div>
                    <p className="text-white text-sm font-medium">Croissance</p>
                  </div>
                </div>
              </div>
              <div className="relative h-48 rounded-xl overflow-hidden border-2 border-secondary/30 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 to-secondary/10 flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="text-4xl">💼</div>
                    <p className="text-white text-sm font-medium">Finance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 text-slate-400 text-sm text-center pb-8">
            <p>© 2025 Tous droits réservés.</p>
          </div>
        </div>

        {/* Right Panel - Form Section */}
        <div className="flex items-center justify-center p-4 lg:p-8 bg-slate-900/50 backdrop-blur-sm">
          {children}
        </div>
      </div>
    </main>
  )
}
