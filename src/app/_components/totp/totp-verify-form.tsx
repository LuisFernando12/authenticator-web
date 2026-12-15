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
    const { register, handleSubmit, formState } = useForm<TOTPVerifyFormValues>({});
    const [transition, startTransition] = useTransition();
    const navigate = useRouter();
    const onSubmit = ({ otp }: TOTPVerifyFormValues): void => {
        try {
            startTransition(async () => {
                await MfaTOTPVerify(otp.join(''));
            });
            navigate.replace('/home');
        } catch {
            toast.add({
                type: 'error',
                title: 'Verify TOTP',
                description: 'Error to verify TOTP !',
            });
            return;
        }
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
            <div className=" flex gap-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <input
                        key={index}
                        type="text"
                        data-otp-id={index + 1}
                        className="w-14 h-14 border border-[#27272a] bg-[#18181b] font-semibold text-xl text-[#f4f4f5] rounded-xl text-center"
                        maxLength={1}
                        {...register(`otp.${index}`)}
                        onChange={changeInput}
                        aria-required
                        required
                    />
                ))}
            </div>
            <p className="text-[12px] font-normal text-start text-[#a1a1a9]">
                O código é atualizado a cada 30 segundos.
            </p>
            <button
                className="w-full h-12 bg-[#00d2ef] rounded-xl font-semibold text-sm text-[#09090b] disabled:bg-[#268491]"
                disabled={transition}
            >
                {transition ? 'Validando código' : 'Verificar e continuar'}
            </button>
            <p className="text-center tex-sm text-[#a1a1a9] mt-2">
                Não consegue acessar o aplicativo?{' '}
                <span className="font-semibold text-sm text-center text-[#00d2ef] "> Usar outro método</span>
            </p>
        </form>
    );
};
