import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { ResendActivationForm } from '@/app/_components/resend-activation-form';

export default function ResendActivationPage() {
    return (
        <AuthLayout story={authStories.resendActivation}>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-accent">Ativação de conta</p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">Reenviar link</h1>
            <p className="mb-6 mt-3 text-sm leading-relaxed text-muted">
                Informe o e-mail usado no cadastro para receber um novo link de ativação.
            </p>
            <ResendActivationForm />
        </AuthLayout>
    );
}
