import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { Button } from '@/components';
import { KeyRound, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
    return (
        <AuthLayout story={authStories.settings}>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-accent">Conta</p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">Configurações de segurança</h1>
            <p className="mb-6 mt-3 text-sm leading-relaxed text-muted">
                Gerencie os fatores de autenticação e as aplicações autorizadas na sua conta.
            </p>
            <div className="mb-4 flex gap-4 rounded-xl border border-line bg-surface p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                    <ShieldCheck aria-hidden="true" />
                </span>
                <div>
                    <h2 className="text-sm font-semibold text-ink">Autenticação em duas etapas</h2>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                        Adicione códigos temporários para proteger seu acesso.
                    </p>
                </div>
            </div>
            <Link href="/mfa/totp/register">
                <Button variant="secondary" className="mb-5 w-full">
                    Configurar MFA com TOTP
                </Button>
            </Link>
            <div className="mb-4 flex gap-4 rounded-xl border border-line bg-surface p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                    <KeyRound aria-hidden="true" />
                </span>
                <div>
                    <h2 className="text-sm font-semibold text-ink">Clients OAuth</h2>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                        Revise ou cadastre integrações da sua conta.
                    </p>
                </div>
            </div>
            <div className="grid gap-3">
                <Link href="/client/search">
                    <Button variant="secondary" className="w-full">
                        Consultar client
                    </Button>
                </Link>
                <Link href="/client">
                    <Button className="w-full">Cadastrar client</Button>
                </Link>
            </div>
        </AuthLayout>
    );
}
