'use client'

import { useRef, useEffect } from 'react'
import { Input } from '@/components/ui/input'

interface OtpInputProps {
  value: string
  onChange: (value: string) => void
  maxLength: number
  type?: 'text' | 'password'
}

export function OtpInput({ value, onChange, maxLength, type = 'text' }: OtpInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (inputRef.current && value.length === maxLength) {
      inputRef.current.blur()
    }
  }, [value, maxLength])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, maxLength)
    onChange(val)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && value.length === 0) {
      return
    }
  }

  return (
    <div className="flex gap-2 justify-center">
      {Array.from({ length: maxLength }).map((_, i) => (
        <input
          key={i}
          ref={i === 0 ? inputRef : null}
          type={type}
          maxLength={maxLength}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className={`w-14 h-14 text-center text-2xl font-bold rounded-lg bg-slate-700 border-2 text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
            i < value.length
              ? 'border-primary bg-slate-600'
              : 'border-slate-600 focus:border-primary'
          }`}
          inputMode="numeric"
        />
      ))}
    </div>
  )
}
