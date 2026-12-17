import { Button } from '@/components';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { Check } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Sessão | Authenticator' };

export default function HomePage() {
    return (
        <AuthLayout story={authStories.session}>
            <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent">
                <Check className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-accent">Autenticação concluída</p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">Você está conectado.</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
                Sua identidade foi confirmada e a sessão está pronta para uso.
            </p>
            <div className="my-5 flex items-center gap-3 text-sm text-muted">
                <span className="h-2 w-2 rounded-full bg-success" /> Sessão protegida com autenticação segura
            </div>
            <div className="mb-5 rounded-xl border border-line bg-surface p-4">
                <strong className="text-sm text-ink">Dispositivo atual</strong>
                <p className="mt-1 text-xs text-muted">Navegador seguro · Agora</p>
            </div>
            <div className="grid gap-3">
                <Link href="#">
                    <Button size="lg" className="w-full">
                        Voltar ao início
                    </Button>
                </Link>
                <Link href="/mfa/totp/register">
                    <Button variant="secondary" size="lg" className="w-full">
                        Configurar MFA com TOTP
                    </Button>
                </Link>
                <Link href="/client">
                    <Button variant="secondary" size="lg" className="w-full">
                        Cadastrar client OAuth
                    </Button>
                </Link>
            </div>
        </AuthLayout>
    );
}
