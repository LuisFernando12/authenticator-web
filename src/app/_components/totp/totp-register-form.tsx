'use client';
import { MfaTotpRegister } from '@/actions/mfa/totp/register';
import { Button, Field, FieldLabel, TextField } from '@/components';
import { toast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';

export const TOTPRegisterForm = (): React.ReactElement => {
    const router = useRouter();
    const handleSubmit = async (formData: FormData) => {
        const code = formData.get('code') as string;
        try {
            await MfaTotpRegister({ code });
            toast.add({
                title: 'MFA ativado',
                description: 'A autenticação em duas etapas foi configurada.',
                type: 'success',
            });
            router.push('/mfa/totp/success');
        } catch {
            toast.add({
                title: 'Não foi possível ativar o MFA',
                description: 'Confira o código e tente novamente.',
                type: 'error',
            });
        }
    };
    return (
        <form action={handleSubmit} className="flex flex-col gap-3">
            <Field>
                <FieldLabel htmlFor="totp-code">Código do aplicativo</FieldLabel>
                <TextField
                    id="totp-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="Código de 6 dígitos"
                    name="code"
                    pattern="[0-9]{6}"
                    required
                    minLength={6}
                    maxLength={6}
                />
            </Field>
            <Button type="submit" size="lg" className="w-full">
                Confirmar e ativar TOTP
            </Button>
            <span className="text-center text-xs text-muted">O código de configuração expira em 30 segundos.</span>
        </form>
    );
};
