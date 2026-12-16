import { TOTPVerifyForm } from '@/app/_components/totp/totp-verify-form';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { Lock } from 'lucide-react';

export default function MFAVefifyPage() {
    return (
        <AuthLayout story={authStories.identity}>
            <section className="flex w-full flex-col gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Lock aria-hidden="true" />
                </div>
                <h3 className="text-[13px] font-bold text-accent">Etapa adicional</h3>
                <h2 className="text-3xl font-semibold text-ink">Confirme que é você</h2>
                <p className="text-sm text-muted">Digite o código de 6 dígitos do seu aplicativo autenticador.</p>
                <TOTPVerifyForm />
            </section>
        </AuthLayout>
    );
}
