'use client';

import { unlockAccount } from '@/actions/auth/unlock-account';
import { Button, Field, FieldLabel, TextField } from '@/components';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';

export function UnlockAccountForm() {
    const [code, setCode] = useState('');
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    const submit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        startTransition(async () => {
            await unlockAccount(code);
            router.push('/account/unlocked');
        });
    };

    return (
        <form onSubmit={submit} className="grid gap-4">
            <Field>
                <FieldLabel htmlFor="unlock-code" className="text-xs font-medium text-muted">
                    Código de desbloqueio
                </FieldLabel>
                <TextField
                    id="unlock-code"
                    name="code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]+"
                    value={code}
                    onChange={(event) => setCode(event.target.value)}
                    placeholder="Digite o código numérico"
                    required
                />
            </Field>
            <div className="flex gap-3 rounded-xl border border-danger/40 bg-danger/10 p-4 text-xs leading-relaxed text-muted">
                <strong className="shrink-0 text-ink">Importante</strong>
                <span>Uma senha temporária será enviada ao endereço cadastrado.</span>
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={!code || isPending}>
                {isPending ? 'Desbloqueando...' : 'Confirmar e desbloquear'}
            </Button>
        </form>
    );
}
