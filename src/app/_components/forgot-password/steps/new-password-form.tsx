'use client';
import { newPassword } from '@/actions/auth/new-password';
import { PasswordSchema } from '@/actions/auth/schema/password.schema';
import { Button, Field, FieldGroup, FieldLabel, TextField } from '@/components';
import { PasswordRules } from '@/components/password-rules';
import { toast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
interface Props {
    code: number;
}
export function NewPasswordForm({ code }: Props): React.ReactElement {
    const form = useForm<{ password: string; confirmPassword: string }>({ mode: 'onChange' });
    const [transiction, setStartTransition] = useTransition();
    const router = useRouter();
    const password = useWatch({ control: form.control, name: 'password', defaultValue: '' });
    const confirmPassword = useWatch({ control: form.control, name: 'confirmPassword', defaultValue: '' });
    const disabledButton =
        !form.formState.isValid || transiction || password !== confirmPassword || password.length === 0;
    const onSubmit = async (data: { password: string; confirmPassword: string }) => {
        if (!PasswordSchema.safeParse({ code: code, password: data.password }).success) {
            toast.add({
                title: 'Invalid params',
                description: 'Verify your password and try again!',
                type: 'error',
            });
            return;
        }
        setStartTransition(async () => {
            try {
                const response = await newPassword({ code: code, password: data.password });
                toast.add({
                    title: 'Success',
                    description: response.message,
                    type: 'success',
                });
                form.reset();
                router.push('/forgot-password/success');
            } catch (error) {
                toast.add({
                    title: 'Error',
                    description: 'Error changing password',
                    type: 'error',
                });
                console.error(error);
            }
        });
    };

    return (
        <>
            <div className="mb-5">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-accent">Última etapa</p>
                <h1 className="text-3xl font-semibold tracking-tight text-ink">Crie uma nova senha</h1>
                <p className="mt-2 text-sm text-muted">Escolha uma senha forte que você ainda não tenha usado.</p>
            </div>
            <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
                <FieldGroup className="p-0">
                    <Field>
                        <FieldLabel htmlFor="fieldgroup-password" className="text-xs font-medium text-muted">
                            Nova senha
                        </FieldLabel>
                        <TextField id="fieldgroup-password" type="password" {...form.register('password')} required />
                        <PasswordRules password={password} />
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="fieldgroup-confirm-password" className="text-xs font-medium text-muted">
                            Confirmar senha
                        </FieldLabel>
                        <TextField
                            id="fieldgroup-confirm-password"
                            type="password"
                            {...form.register('confirmPassword')}
                            required
                            aria-invalid={password !== confirmPassword ? 'true' : 'false'}
                        />
                    </Field>
                    <Field orientation="vertical" className="px-0 pt-2">
                        <Button type="submit" disabled={disabledButton} className="w-full">
                            {transiction ? 'Atualizando senha...' : 'Salvar nova senha'}
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        </>
    );
}
