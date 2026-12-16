'use client';

import { MfaTOTPVerify } from '@/actions/mfa/totp/verify';
import { toast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { useForm } from 'react-hook-form';

type TOTPVerifyFormValues = {
    otp: string[];
};

export const TOTPVerifyForm = () => {
    const { register, handleSubmit } = useForm<TOTPVerifyFormValues>({});
    const [transition, startTransition] = useTransition();
    const navigate = useRouter();
    const onSubmit = ({ otp }: TOTPVerifyFormValues): void => {
        startTransition(async () => {
            try {
                await MfaTOTPVerify(otp.join(''));
                navigate.replace('/home');
            } catch {
                toast.add({
                    type: 'error',
                    title: 'Falha na verificação',
                    description: 'Confira o código e tente novamente.',
                });
            }
        });
    };
    const changeInput = ({ target }: React.ChangeEvent<HTMLInputElement>) => {
        if (target.value !== '') {
            const regex = /^[0-9\b]+$/;
            if (!regex.test(target.value)) return;
        }
        if (!target.dataset.otpId) {
            return;
        }
        const otpIndex = parseInt(target.dataset.otpId);

        if (target.value === '' && otpIndex > 1) {
            const previousInput = document.querySelector(`[data-otp-id="${otpIndex - 1}"]`) as HTMLInputElement;
            previousInput.focus();
            return;
        }

        if (target.value !== '' && otpIndex < 6) {
            const nextInput = document.querySelector(`[data-otp-id="${otpIndex + 1}"]`) as HTMLInputElement;
            nextInput.focus();
        }
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3.5">
            <div className=" flex gap-4.5">
                {Array.from({ length: 6 }).map((_, index) => {
                    const field = register(`otp.${index}`);
                    return (
                        <input
                            key={index}
                            type="text"
                            inputMode="numeric"
                            autoComplete={index === 0 ? 'one-time-code' : 'off'}
                            aria-label={`Dígito ${index + 1}`}
                            data-otp-id={index + 1}
                            className="h-14  w-16 rounded-xl border border-line bg-surface text-center text-xl font-semibold text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                            maxLength={1}
                            {...field}
                            onChange={(event) => {
                                void field.onChange(event);
                                changeInput(event);
                            }}
                            aria-required
                            required
                        />
                    );
                })}
            </div>
            <p className="text-start text-xs font-normal text-muted">O código é atualizado a cada 30 segundos.</p>
            <button
                className="h-12 w-full rounded-xl bg-accent text-sm font-semibold text-background transition-colors hover:bg-accent-hover disabled:cursor-wait disabled:opacity-60"
                disabled={transition}
            >
                {transition ? 'Validando código' : 'Verificar e continuar'}
            </button>
            <p className="mt-2 text-center text-sm text-muted">
                Não consegue acessar o aplicativo?{' '}
                <span className="text-center text-sm font-semibold text-accent"> Usar outro método</span>
            </p>
        </form>
    );
};
