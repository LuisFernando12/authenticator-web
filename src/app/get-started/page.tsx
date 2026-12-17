import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Rocket } from 'lucide-react';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';

export default function GetStartedPage() {
    return (
        <AuthLayout story={authStories.gettingStarted}>
            <div className="w-full max-w-[520px] space-y-4 rounded-2xl border border-line bg-surface/60 p-7">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Rocket className="h-6 w-6" />
                </div>
                <h1 className="text-2xl font-semibold text-ink">Comece a usar o Authenticator</h1>
                <p className="text-sm leading-relaxed text-muted">
                    Crie sua conta de desenvolvedor, cadastre uma aplicação e configure o fluxo OAuth com PKCE.
                </p>
                <div className="pt-4 border-t border-zinc-800 flex flex-col gap-2">
                    <Link
                        href="/register"
                        className="block w-full rounded-lg bg-accent py-3 text-center text-sm font-semibold text-background transition-colors hover:bg-accent-hover"
                    >
                        Criar conta de desenvolvedor
                    </Link>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 pt-2 text-sm text-muted transition-colors hover:text-ink"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Voltar ao início</span>
                    </Link>
                </div>
            </div>
        </AuthLayout>
    );
}
