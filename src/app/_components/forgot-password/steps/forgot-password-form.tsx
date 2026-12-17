'use client';
import { resetPassword } from '@/actions/auth/reset-password';
import { Button, Field, FieldGroup, FieldLabel, TextField } from '@/components';
import { toast } from '@/components/ui/toast';
import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
interface Props {
    nextStep: (value: boolean) => void;
}
export function ForgotPasswordForm({ nextStep }: Props) {
    const form = useForm<{ email: string }>();
    const [transition, setStartTransition] = useTransition();

    const onSubmit = async (data: { email: string }) => {
        setStartTransition(async () => {
            try {
                const response = await resetPassword(data.email);
                toast.add({
                    title: 'Success',
                    description: response.message,
                    type: 'success',
                });
                form.reset();
                nextStep(true);
            } catch (error) {
                toast.add({
                    title: 'Não foi possível enviar o código',
                    description: error instanceof Error ? error.message : 'Tente novamente em instantes.',
                    type: 'error',
                });
            }
        });
    };
    return (
        <>
            <div className="mb-5">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-accent">Recuperar acesso</p>
                <h1 className="text-3xl font-semibold tracking-tight text-ink">Redefina sua senha</h1>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                    Enviaremos um código para o e-mail associado à sua conta.
                </p>
            </div>
            <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
                <FieldGroup className="p-0">
                    <Field>
                        <FieldLabel htmlFor="fieldgroup-email" className="text-xs font-medium text-muted">
                            E-mail
                        </FieldLabel>
                        <TextField
                            id="fieldgroup-email"
                            type="email"
                            placeholder="name@example.com"
                            {...form.register('email')}
                            required
                        />
                    </Field>
                    <Field orientation="vertical" className="px-0 pt-2">
                        <Button type="submit" disabled={transition} className="w-full">
                            {transition ? 'Enviando...' : 'Enviar código'}
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        </>
    );
}
