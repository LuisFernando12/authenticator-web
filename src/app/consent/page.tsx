import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { Button } from '@/components';
import { Check, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

interface ConsentScreenQueryParams {
    responseType: string;
    clientId: string;
    redirectUri: string;
    state: string;
    scope: string;
    codeChallenge?: string;
    codeChallengeMethod?: string;
    secret?: string;
    oauthRequestId: string;
}

const scopeLabels: Record<string, string> = {
    profile: 'Consultar seu perfil',
    email: 'Consultar seu endereço de e-mail',
    offline_access: 'Manter sua sessão ativa',
    openid: 'Confirmar sua identidade',
};

export default async function ConsentScreen({
    searchParams,
}: {
    searchParams: Promise<ConsentScreenQueryParams>;
}): Promise<React.ReactElement> {
    const consentParams = await searchParams;
    const params = new URLSearchParams();
    Object.entries(consentParams).forEach(([key, value]) => {
        if (value) params.set(key, value);
    });
    const clientName = consentParams.clientId.split('-')[0] || 'Aplicação';
    const scopes = consentParams.scope.split(/[+ ]/).filter(Boolean);

    return (
        <AuthLayout story={authStories.identity}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-2 text-xs font-semibold tracking-wide text-accent">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Solicitação de acesso
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">Autorizar esta aplicação?</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
                <strong className="font-semibold text-ink">{clientName}</strong> solicita acesso à sua conta. Revise as
                permissões antes de continuar.
            </p>
            <ul className="my-6 space-y-3 rounded-2xl border border-line bg-surface p-4">
                {scopes.map((scope) => (
                    <li key={scope} className="flex items-center gap-3 text-sm text-ink">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                            <Check className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {scopeLabels[scope] ?? `Acessar ${scope}`}
                    </li>
                ))}
            </ul>
            <p className="mb-5 flex items-center gap-2 text-xs text-muted">
                <span className="h-2 w-2 rounded-full bg-accent" /> Conexão verificada · OAuth 2.0 seguro
            </p>
            <div className="grid gap-3">
                <Link href={`/oauth/login?${params.toString()}`}>
                    <Button type="button" size="lg" className="w-full">
                        Autorizar e continuar
                    </Button>
                </Link>
                <Link href="/">
                    <Button type="button" variant="secondary" size="lg" className="w-full">
                        Cancelar
                    </Button>
                </Link>
            </div>
            <p className="mt-5 text-center text-xs leading-relaxed text-muted">
                Você pode revogar esse acesso a qualquer momento nas configurações da conta.
            </p>
        </AuthLayout>
    );
}
