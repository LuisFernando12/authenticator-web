'use client';

import { Button, Field, FieldLabel, TextField } from '@/components';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function ClientSearchForm() {
    const router = useRouter();
    const [clientId, setClientId] = useState('');

    return (
        <form
            className="grid gap-5"
            onSubmit={(event) => {
                event.preventDefault();
                if (clientId.trim()) router.push(`/client/${encodeURIComponent(clientId.trim())}`);
            }}
        >
            <Field>
                <FieldLabel htmlFor="client-id" className="text-xs font-medium text-muted">
                    Client ID
                </FieldLabel>
                <TextField
                    id="client-id"
                    value={clientId}
                    onChange={(event) => setClientId(event.target.value)}
                    placeholder="auth_portal_web_7f2a91"
                    required
                />
            </Field>
            <Button type="submit" size="lg" className="w-full">
                Consultar client
            </Button>
        </form>
    );
}
