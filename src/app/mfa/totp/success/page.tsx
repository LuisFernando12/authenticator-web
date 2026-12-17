import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { Button } from '@/components';
import { Check } from 'lucide-react';
import Link from 'next/link';

export default function TotpSuccessPage() {
    return (
        <AuthLayout story={authStories.totpEnabled}>
            <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-success-soft text-success">
                <Check className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-success">Proteção ativada</p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">MFA configurado.</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
                Sua conta agora exige um código do aplicativo autenticador durante o login.
            </p>
            <div className="mt-6">
                <Link href="/home">
                    <Button size="lg" className="w-full">
                        Voltar à sessão
                    </Button>
                </Link>
            </div>
        </AuthLayout>
    );
}
