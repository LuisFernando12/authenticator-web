'use client';
import { MfaTotpRegister } from '@/actions/mfa/totp/register';
import { TextField } from '@/components';
import { toast } from '@/components/ui/toast';

export const TOTPRegisterForm = (): React.ReactElement => {
    const handleSubmit = async (formData: FormData) => {
        const code = formData.get('code') as string;
        try {
            await MfaTotpRegister({ code });
            toast.add({
                title: 'TOTP register',
                description: 'TOTP registered successfully',
                type: 'success',
            });
        } catch (error) {
            console.error('Failed to register TOTP', error);
            toast.add({
                title: 'TOTP register',
                description: 'Failed to register TOTP',
                type: 'error',
            });
        }
    };
    return (
        <form action={handleSubmit} className="flex flex-col gap-4">
            <label>Código do aplicativo</label>
            <TextField type="text" placeholder="Código de 6 dígitos" name="code" />
            <button className="w-4/5 h-11 p-2 bg-[#00d2ef] font-semibold text-[#09090b] rounded-lg">
                Confirmar e ativar TOTP
            </button>
            <span className="w-4/5 text-center text-sm text-[#a1a1a9] font-normal">
                O código de configuração expira em 30 segundos.
            </span>
        </form>
    );
};
