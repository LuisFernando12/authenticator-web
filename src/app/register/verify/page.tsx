import { verifyEmail } from '@/actions/auth/verify-email';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { Button } from '@/components';
import { Check, MailCheck } from 'lucide-react';
import Link from 'next/link';

export default async function VerifyEmailPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
    const { token } = await searchParams;
    let isVerified = false;
    let hasInvalidToken = false;

    if (token) {
        try {
            await verifyEmail(token);
            isVerified = true;
        } catch {
            hasInvalidToken = true;
        }
    }

    return (
        <AuthLayout story={isVerified ? authStories.accountActivated : authStories.emailVerification}>
            <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent">
                {isVerified ? <Check aria-hidden="true" /> : <MailCheck aria-hidden="true" />}
            </div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[.14em] text-accent">
                {isVerified ? 'Conta ativada' : 'Verifique seu e-mail'}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">
                {isVerified
                    ? 'Seu acesso está pronto.'
                    : hasInvalidToken
                      ? 'Este link não é válido.'
                      : 'Confirme seu endereço.'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
                {isVerified
                    ? 'Seu endereço foi confirmado. Agora você já pode entrar na sua conta.'
                    : hasInvalidToken
                      ? 'O link pode ter expirado ou já ter sido usado. Solicite um novo e-mail de ativação.'
                      : 'Enviamos um link de ativação para o endereço informado no cadastro.'}
            </p>
            <div className="mt-6 grid gap-3">
                {isVerified ? (
                    <Link href="/">
                        <Button size="lg" className="w-full">
                            Entrar na conta
                        </Button>
                    </Link>
                ) : (
                    <Link href="/register/resend">
                        <Button size="lg" className="w-full">
                            Reenviar e-mail de ativação
                        </Button>
                    </Link>
                )}
            </div>
        </AuthLayout>
    );
}
