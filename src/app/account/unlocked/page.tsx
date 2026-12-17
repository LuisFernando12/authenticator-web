import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { Button } from '@/components';
import { Check } from 'lucide-react';
import Link from 'next/link';

export default function AccountUnlockedPage() {
    return (
        <AuthLayout story={authStories.accountUnlocked}>
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-success-soft text-success">
                <Check className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-success">Acesso restabelecido</p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">Conta desbloqueada</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
                Confira sua caixa de entrada para obter a senha temporária e entrar novamente.
            </p>
            <div className="my-6 flex gap-3 rounded-xl border border-accent-deeep bg-accent-soft p-4 text-xs leading-relaxed text-muted">
                <strong className="shrink-0 text-ink">Próximo passo</strong>
                <span>Depois do login, escolha uma nova senha para proteger a conta.</span>
            </div>
            <Link href="/">
                <Button size="lg" className="w-full">
                    Ir para o login
                </Button>
            </Link>
        </AuthLayout>
    );
}
