'use client';
import { registerUser } from '@/actions/user/register';
import { User } from '@/actions/user/schema/user.schema';
import { PasswordRules } from '@/components/password-rules';
import { useActionState, useState } from 'react';
import { Button, Field, FieldGroup, FieldLabel, TextField } from '../../components';

const initialState = {
    success: false,
    message: '',
    errors: {},
};
export function UserForm() {
    const [state, formAction, isPending] = useActionState(registerUser, initialState);
    const [form, setForm] = useState<User & { confirmPassword: string }>({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const enableButton =
        Object.values(form ?? {}).every((value) => value !== '' && value !== undefined) &&
        form?.password === form?.confirmPassword;
    const changeForm = (event: React.ChangeEvent<HTMLInputElement>) => {
        const fieldName = event.target.name === 'confirm-password' ? 'confirmPassword' : event.target.name;
        setForm({
            ...form,
            [fieldName]: event.target.value,
        });
    };
    return (
        <form action={formAction}>
            <FieldGroup className="w-full gap-5 p-0">
                <div className="mb-1">
                    <h1 className="text-3xl font-semibold tracking-tight text-ink">Crie sua conta</h1>
                    <p className="mt-2 text-sm text-muted">Configure sua identidade para começar.</p>
                </div>
                <Field>
                    <FieldLabel htmlFor="fieldgroup-username" className="text-xs font-medium text-muted">
                        Nome
                    </FieldLabel>
                    <TextField
                        id="fieldgroup-username"
                        name="name"
                        placeholder="John Doe"
                        required
                        aria-invalid={!!state.errors?.name}
                        onChange={changeForm}
                    />
                    {state.errors?.name && (
                        <span className="ml-2 mt-1 text-xs text-danger">{state.errors.name.join(', ')}</span>
                    )}
                </Field>
                <Field>
                    <FieldLabel htmlFor="fieldgroup-email" className="text-xs font-medium text-muted">
                        E-mail
                    </FieldLabel>
                    <TextField
                        id="fieldgroup-email"
                        type="email"
                        placeholder="name@example.com"
                        name="email"
                        required
                        aria-invalid={!!state.errors?.email}
                        onChange={changeForm}
                    />
                    {state.errors?.email && (
                        <span className="ml-2 mt-1 text-xs text-danger">{state.errors.email.join(', ')}</span>
                    )}
                </Field>
                <Field>
                    <FieldLabel htmlFor="fieldgroup-password" className="text-xs font-medium text-muted">
                        Senha
                    </FieldLabel>
                    <TextField
                        id="fieldgroup-password"
                        type="password"
                        name="password"
                        required
                        aria-invalid={!!state.errors?.password}
                        onChange={changeForm}
                    />
                    <PasswordRules password={form.password || ''} />
                </Field>
                <Field>
                    <FieldLabel htmlFor="fieldgroup-confirm-password" className="text-xs font-medium text-muted">
                        Confirmar senha
                    </FieldLabel>
                    <TextField
                        id="fieldgroup-confirm-password"
                        type="password"
                        name="confirm-password"
                        required
                        aria-invalid={form.confirmPassword !== form.password}
                        onChange={changeForm}
                    />
                    {form.confirmPassword !== form.password && (
                        <span className="text-red-400 font-mono text-xs ml-2 mt-1">As senhas não coincidem</span>
                    )}
                </Field>
                <Field orientation="vertical" className="py-4 w-full">
                    <Button type="submit" disabled={isPending || !enableButton} className="w-full">
                        {isPending ? 'Criando conta...' : 'Criar conta'}
                    </Button>
                </Field>
            </FieldGroup>
        </form>
    );
}
