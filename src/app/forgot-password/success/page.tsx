import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { Button } from '@/components';
import { Check } from 'lucide-react';
import Link from 'next/link';

export default function PasswordUpdatedPage() {
    return (
        <AuthLayout story={authStories.passwordUpdated}>
            <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-success-soft text-success">
                <Check className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-success">Senha atualizada</p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">Você já pode entrar.</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
                Sua nova senha foi salva. Use-a para acessar sua conta com segurança.
            </p>
            <div className="mt-6">
                <Link href="/">
                    <Button size="lg" className="w-full">
                        Ir para o login
                    </Button>
                </Link>
            </div>
        </AuthLayout>
    );
}
