'use client';

import { newTokenEmailActive } from '@/actions/auth/new-token-email-active';
import { Button, Field, FieldLabel, TextField } from '@/components';
import { toast } from '@/components/ui/toast';
import { useState, useTransition } from 'react';

export function ResendActivationForm() {
    const [email, setEmail] = useState('');
    const [isPending, startTransition] = useTransition();

    const submit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        startTransition(async () => {
            try {
                const response = await newTokenEmailActive(email);
                toast.add({ title: 'E-mail enviado', description: response.message, type: 'success' });
            } catch {
                toast.add({
                    title: 'Não foi possível reenviar',
                    description: 'Confira o endereço e tente novamente.',
                    type: 'error',
                });
            }
        });
    };

    return (
        <form onSubmit={submit} className="grid gap-5">
            <Field>
                <FieldLabel htmlFor="activation-email" className="text-xs font-medium text-muted">
                    E-mail da conta
                </FieldLabel>
                <TextField
                    id="activation-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    placeholder="voce@exemplo.com"
                />
            </Field>
            <Button type="submit" size="lg" className="w-full" disabled={isPending}>
                {isPending ? 'Enviando...' : 'Reenviar link de ativação'}
            </Button>
        </form>
    );
}
