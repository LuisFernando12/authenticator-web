import { getClient } from '@/actions/client/get-client';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { Button } from '@/components';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';

type ClientRecord = {
    name?: string;
    clientId?: string;
    id?: string;
    isConfidential?: boolean;
    grantTypes?: string[];
    scopes?: string[];
    redirectUris?: string[];
};

export default async function ClientDetailsPage({ params }: { params: Promise<{ clientId: string }> }) {
    const { clientId } = await params;
    let client: ClientRecord | null = null;
    let hasError = false;

    try {
        client = (await getClient(decodeURIComponent(clientId))) as ClientRecord;
    } catch {
        hasError = true;
    }

    if (hasError || !client) {
        return (
            <AuthLayout story={authStories.clientSearch}>
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-danger/10 text-danger">
                    <AlertTriangle aria-hidden="true" />
                </div>
                <h1 className="text-3xl font-semibold text-ink">Client não encontrado</h1>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                    Confira o client ID e tente consultar novamente.
                </p>
                <div className="mt-6 grid gap-3">
                    <Link href="/client/search">
                        <Button size="lg" className="w-full">
                            Buscar outro client
                        </Button>
                    </Link>
                    <Link href="/client">
                        <Button variant="secondary" size="lg" className="w-full">
                            Cadastrar client
                        </Button>
                    </Link>
                </div>
            </AuthLayout>
        );
    }

    const metadata = [
        ['Client ID', client.clientId ?? client.id ?? decodeURIComponent(clientId)],
        ['Client secret', '••••••••••••••'],
        ['Redirect URI', client.redirectUris?.join(', ') || 'Nenhum endereço cadastrado'],
    ];

    return (
        <AuthLayout
            story={{
                ...authStories.clientDetails,
                title: client.name ?? authStories.clientDetails.title,
            }}
        >
            <div className="mb-5 inline-flex rounded-full border border-success/30 bg-success-soft px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-success">
                Ativo
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">{client.name ?? 'Detalhes do client'}</h1>
            <p className="mt-2 text-sm text-muted">
                Cliente {client.isConfidential ? 'confidencial' : 'público'} ·{' '}
                {client.grantTypes?.join(', ') || 'Grant type não informado'}
            </p>
            <dl className="my-6 grid gap-3">
                {metadata.map(([label, value]) => (
                    <div
                        key={label}
                        className="grid gap-2 rounded-xl border border-line bg-surface p-4 sm:grid-cols-[120px_1fr]"
                    >
                        <dt className="text-xs font-medium text-muted">{label}</dt>
                        <dd className="break-all text-xs text-ink">{value}</dd>
                    </div>
                ))}
            </dl>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">Escopos permitidos</p>
            <div className="mb-6 flex flex-wrap gap-2">
                {(client.scopes ?? []).map((scope) => (
                    <span
                        key={scope}
                        className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink"
                    >
                        {scope}
                    </span>
                ))}
            </div>
            <div className="grid gap-3">
                <Link href="/client/search">
                    <Button variant="secondary" size="lg" className="w-full">
                        Buscar outro client
                    </Button>
                </Link>
                <Link href="/client">
                    <Button size="lg" className="w-full">
                        Cadastrar client
                    </Button>
                </Link>
            </div>
        </AuthLayout>
    );
}
