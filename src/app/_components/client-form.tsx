'use client';

import { createClient } from '@/actions/client/create';
import { ClientSchema, ClientSchemaType } from '@/actions/client/schema/client.schema';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { Button, Field, FieldGroup, FieldLabel, TextField } from '@/components';
import { Select } from '@/components/select';
import { toast } from '@/components/ui/toast';
import { PlusCircle, TrashIcon } from 'lucide-react';
import { Check } from 'lucide-react';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';

export const ClientForm = (): React.ReactElement => {
    const grantTypes = ['authorization_code', 'refresh_token', 'client_credentials'];
    const form = useForm<ClientSchemaType>({
        defaultValues: {
            grantTypes: [grantTypes[0]],
            redirectUris: [''],
            scopes: ['profile'],
            isConfidential: true,
        },
    });
    const [transition, startTransition] = useTransition();
    const [countRedirects, setCountRedirects] = useState(1);
    const [countScopes, setCountScopes] = useState(1);
    const [createdClient, setCreatedClient] = useState<{ clientId: string; clientSecret: string } | null>(null);
    const router = useRouter();

    const resetForm = () => {
        form.reset({
            grantTypes: [grantTypes[0]],
            redirectUris: [''],
            scopes: ['profile'],
            isConfidential: true,
            name: '',
        });
    };

    const onSubmit = (data: ClientSchemaType) => {
        const isSafeParse = ClientSchema.safeParse(data);
        if (isSafeParse.success === false) {
            toast.add({
                title: 'Confira os dados',
                description: 'Revise os endereços de retorno e os campos obrigatórios.',
                type: 'error',
            });
            return;
        }
        startTransition(async () => {
            try {
                const result = (await createClient(data)) as Record<string, unknown> | null;
                const response = (result?.client as Record<string, unknown> | undefined) ?? result ?? {};
                setCreatedClient({
                    clientId: String(response.clientId ?? response.client_id ?? response.id ?? ''),
                    clientSecret: String(response.clientSecret ?? response.client_secret ?? response.secret ?? ''),
                });
                toast.add({
                    title: 'Aplicação cadastrada',
                    description: 'O client OAuth foi criado com sucesso.',
                    type: 'success',
                });
                resetForm();
                return;
            } catch (error) {
                toast.add({
                    title: 'Não foi possível criar a aplicação',
                    description: 'Tente novamente em instantes.',
                    type: 'error',
                });
                console.error('Error creating client:', error);
                return;
            }
        });
    };

    if (createdClient) {
        return (
            <AuthLayout wide story={authStories.clientCreated}>
                <section
                    className="grid gap-4 rounded-2xl border border-line bg-surface/60 p-5 sm:p-7"
                    aria-live="polite"
                >
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-success-soft text-success">
                        <Check className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <div>
                        <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-success">
                            Aplicação registrada
                        </p>
                        <h1 className="text-2xl font-semibold text-ink">Client criado</h1>
                        <p className="mt-2 text-sm text-muted">
                            Guarde as credenciais em um local seguro. O segredo pode ser exibido apenas uma vez.
                        </p>
                    </div>
                    <Credential label="Client ID" value={createdClient.clientId} />
                    <Credential label="Client secret · exibido uma vez" value={createdClient.clientSecret} />
                    <div className="rounded-xl border border-warning/30 bg-warning/10 p-4 text-xs leading-relaxed text-muted">
                        <strong className="text-ink">Guarde agora.</strong> O segredo não poderá ser consultado
                        novamente.
                    </div>
                    <Button
                        type="button"
                        size="lg"
                        className="w-full"
                        onClick={() => {
                            setCreatedClient(null);
                            setCountRedirects(1);
                            setCountScopes(1);
                        }}
                    >
                        Cadastrar outro client
                    </Button>
                    <Button
                        type="button"
                        variant="secondary"
                        className="w-full"
                        onClick={() => router.push('/client/search')}
                    >
                        Consultar client por ID
                    </Button>
                    <Button type="button" variant="ghost" className="w-full" onClick={() => router.push('/home')}>
                        Voltar à sessão
                    </Button>
                </section>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout wide story={authStories.clientRegistration}>
            <div className="rounded-2xl border border-line bg-surface/60 p-5 sm:p-7">
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup className="items-stretch gap-5 p-0">
                        <div className="mb-1">
                            <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-accent">
                                OAuth 2.0 · Cadastro de client
                            </p>
                            <h1 className="text-2xl font-semibold tracking-tight text-ink">Cadastrar aplicação</h1>
                            <p className="mt-2 text-sm leading-relaxed text-muted">
                                Defina os endereços de retorno, os escopos e o tipo de cliente. Clientes públicos devem
                                usar PKCE.
                            </p>
                        </div>
                        <Field orientation="vertical" className="w-full">
                            <FieldLabel htmlFor="fieldgroup-name" className="text-zinc-300 font-mono text-xs">
                                Nome da aplicação
                            </FieldLabel>
                            <TextField
                                id="fieldgroup-name"
                                type="text"
                                placeholder="Ex.: Portal Web"
                                {...form.register('name')}
                                required
                            />
                        </Field>
                        <Field orientation="vertical" className="w-full overflow-hidden ">
                            <FieldLabel htmlFor="fieldgroup-redirect" className="text-zinc-300 font-mono text-xs">
                                Redirect URI
                            </FieldLabel>
                            <div className="max-h-52 overflow-y-auto overflow-x-hidden flex flex-col gap-2">
                                {Array.from({ length: countRedirects }).map((_, index) => (
                                    <div className="flex  gap-1 justify-center items-center" key={index}>
                                        <TextField
                                            id={'fieldgroup-redirect-' + index}
                                            type="text"
                                            placeholder="https://acme.com/callback"
                                            required={index === 0}
                                            {...form.register(`redirectUris.${index}`)}
                                        />
                                        {index === countRedirects - 1 && countRedirects < 4 ? (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setCountRedirects((count) => Math.min(count + 1, 4))}
                                                aria-label="Adicionar redirect URI"
                                            >
                                                <PlusCircle className="h-5 w-5 text-accent" />
                                            </Button>
                                        ) : (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => {
                                                    form.unregister(`redirectUris.${countRedirects - 1}`);
                                                    setCountRedirects((count) => Math.max(count - 1, 1));
                                                }}
                                                aria-label="Remover redirect URI"
                                            >
                                                <TrashIcon className="h-5 w-5 text-danger" />
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </Field>
                        <Field orientation="vertical" className="w-full">
                            <FieldLabel htmlFor="fieldgroup-grant" className="text-zinc-300 font-mono text-xs">
                                Grant type
                            </FieldLabel>
                            <Controller
                                name="grantTypes"
                                control={form.control}
                                render={({ field }) => (
                                    <Select
                                        items={grantTypes}
                                        type="multiple"
                                        className="h-auto min-h-10 py-1.5"
                                        chipClassName="h-6 px-1 text-[10px] leading-none"
                                        onChange={field.onChange}
                                        value={field.value}
                                        required
                                    />
                                )}
                            />
                        </Field>
                        <Field orientation="vertical" className="w-full">
                            <FieldLabel htmlFor="fieldgroup-scopes" className="text-zinc-300 font-mono text-xs">
                                Escopos permitidos
                            </FieldLabel>
                            <div className="flex flex-col gap-2 max-h-52 overflow-y-auto overflow-x-hidden">
                                {Array.from({ length: countScopes }).map((_, index) => (
                                    <div className="flex gap-1 justify-center items-center" key={index}>
                                        <TextField
                                            id={'fieldgroup-scopes-' + index}
                                            type="text"
                                            placeholder="profile"
                                            {...form.register(`scopes.${index}`)}
                                            required={index === 0}
                                        />
                                        {index === countScopes - 1 && countScopes < 4 ? (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setCountScopes((count) => Math.min(count + 1, 4))}
                                                title="Adicionar escopo"
                                            >
                                                <PlusCircle className="h-5 w-5 text-accent" />
                                            </Button>
                                        ) : (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => {
                                                    form.unregister(`scopes.${countScopes - 1}`);
                                                    setCountScopes((count) => Math.max(count - 1, 1));
                                                }}
                                                title="Remover escopo"
                                            >
                                                <TrashIcon className="h-5 w-5 text-danger" />
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </Field>
                        <Field orientation="horizontal" className="w-full gap-1 pl-1">
                            <TextField
                                id="fieldgroup-confidential"
                                type="checkbox"
                                className="w-4 h-4"
                                {...form.register('isConfidential')}
                            />
                            <FieldLabel htmlFor="fieldgroup-confidential" className="text-zinc-300 font-mono text-xs">
                                Cliente confidencial
                            </FieldLabel>
                        </Field>
                        <Field orientation="vertical" className="w-full">
                            <Button type="submit" className="w-full" disabled={transition}>
                                {transition ? 'Criando client...' : 'Criar client OAuth'}
                            </Button>
                        </Field>
                        <p className="text-center text-xs text-muted">
                            <button
                                type="button"
                                className="text-accent hover:text-accent-hover"
                                onClick={() => router.push('/client/search')}
                            >
                                Já tem um client? Consultar por ID
                            </button>
                        </p>
                    </FieldGroup>
                </form>
            </div>
        </AuthLayout>
    );
};

function Credential({ label, value }: { label: string; value: string }) {
    return (
        <div className="rounded-xl border border-line bg-surface p-4">
            <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-muted">{label}</span>
            <div className="flex items-center justify-between gap-3">
                <code className="break-all text-xs text-ink">{value || 'Credencial não retornada pela API'}</code>
                {!!value && (
                    <button
                        type="button"
                        className="shrink-0 text-[10px] font-bold text-accent hover:text-accent-hover"
                        onClick={() => void navigator.clipboard?.writeText(value)}
                    >
                        COPIAR
                    </button>
                )}
            </div>
        </div>
    );
}
