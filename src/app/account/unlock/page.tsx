import { UnlockAccountForm } from '@/app/_components/unlock-account-form';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { LockKeyhole } from 'lucide-react';
import Link from 'next/link';

export default function UnlockAccountPage() {
    return (
        <AuthLayout story={authStories.accountUnlock}>
            <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                <LockKeyhole className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-accent">Confirme sua identidade</p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">Desbloquear conta</h1>
            <p className="mb-6 mt-3 text-sm leading-relaxed text-muted">
                Digite o código numérico recebido por e-mail para liberar a conta.
            </p>
            <UnlockAccountForm />
            <div className="mt-5 text-center">
                <Link href="/" className="text-sm font-medium text-accent hover:text-accent-hover">
                    Voltar para entrar
                </Link>
            </div>
        </AuthLayout>
    );
}
