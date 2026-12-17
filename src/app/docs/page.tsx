import React from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';

export default function DocsPage() {
    return (
        <AuthLayout story={authStories.documentation}>
            <div className="w-full max-w-[520px] space-y-4 rounded-2xl border border-line bg-surface/60 p-7">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent">
                    <BookOpen className="h-6 w-6" />
                </div>
                <h1 className="text-2xl font-semibold text-ink">Documentação Authenticator</h1>
                <p className="text-sm leading-relaxed text-muted">
                    Consulte referências da API e guias de integração OAuth 2.0, PKCE e SDKs.
                </p>
                <div className="pt-4 border-t border-zinc-800">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Voltar ao início</span>
                    </Link>
                </div>
            </div>
        </AuthLayout>
    );
}
