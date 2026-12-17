'use client';

import { Button } from '@/components';
import React, { useEffect, useRef, useState } from 'react';

interface FormOTPProps {
    sendOtp: (code: number) => void;
}

export function FormOTP({ sendOtp }: FormOTPProps) {
    const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

    useEffect(() => inputRefs.current[0]?.focus(), []);

    const updateDigit = (index: number, value: string) => {
        const digits = value.replace(/\D/g, '').slice(-1);
        setOtp((current) => current.map((digit, itemIndex) => (itemIndex === index ? digits : digit)));
        if (digits && index < 5) inputRefs.current[index + 1]?.focus();
    };

    const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
        event.preventDefault();
        const digits = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6).split('');
        setOtp((current) => current.map((_, index) => digits[index] ?? ''));
        inputRefs.current[Math.min(digits.length, 5)]?.focus();
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (otp.every(Boolean)) sendOtp(Number(otp.join('')));
    };

    return (
        <form onSubmit={handleSubmit} className="w-full">
            <div className="mb-5">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-accent">
                    Verificação de segurança
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-ink">Digite o código</h1>
                <p className="mt-2 text-sm text-muted">Informe os seis dígitos enviados para o seu e-mail.</p>
            </div>
            <div className="mb-5 flex gap-2">
                {otp.map((digit, index) => (
                    <input
                        ref={(element) => {
                            inputRefs.current[index] = element;
                        }}
                        key={index}
                        type="text"
                        inputMode="numeric"
                        autoComplete={index === 0 ? 'one-time-code' : 'off'}
                        aria-label={`Dígito ${index + 1}`}
                        className="h-16 min-w-0 flex-1 rounded-xl border border-line bg-surface text-center text-xl font-semibold text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                        value={digit}
                        onChange={(event) => updateDigit(index, event.target.value)}
                        onPaste={handlePaste}
                        onKeyDown={(event) => {
                            if (event.key === 'Backspace' && !digit && index > 0) inputRefs.current[index - 1]?.focus();
                        }}
                    />
                ))}
            </div>
            <Button type="submit" className="w-full" size="lg" disabled={!otp.every(Boolean)}>
                Verificar código
            </Button>
        </form>
    );
}
