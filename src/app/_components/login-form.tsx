'use client';
import { loginAuth } from '@/actions/auth/login.auth';
import { loginOauth } from '@/actions/oauth/login.oauth';
import { OauthQueryParams, OauthQueryParamsSchema } from '@/actions/oauth/schemas/login.schema';
import { toast } from '@/components/ui/toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { Button, Field, FieldGroup, FieldLabel, TextField } from '../../components';
interface Props {
    oauthParams?: OauthQueryParams;
    type: 'oauth-login' | 'default';
}
export function LoginForm({ oauthParams, type }: Props) {
    const [error, setError] = useState<string>('');
    const form = useForm<{
        email: string;
        password: string;
    }>({ mode: 'onChange' });
    const [transition, setStartTransition] = useTransition();
    const route = useRouter();
    const onSubmit = (data: { email: string; password: string }) => {
        setError('');
        setStartTransition(async () => {
            try {
                if (type === 'default') {
                    const { mfa } = await loginAuth(data);
                    if (mfa) return route.push('/mfa/totp/verify');
                    return route.push('/home');
                }
                if (type === 'oauth-login' && OauthQueryParamsSchema.safeParse(oauthParams).success) {
                    const redirectUrl = await loginOauth({ ...data, params: oauthParams! });
                    if (redirectUrl) window.location.assign(redirectUrl);
                    return;
                } else {
                    toast.add({
                        title: 'Error',
                        description: 'Os dados de autorização estão inválidos.',
                        type: 'error',
                    });
                    return;
                }
            } catch {
                setError('E-mail ou senha incorretos. Confira os dados e tente novamente.');
            }
        });
    };
    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup className="w-full gap-5 p-0">
                <div className="mb-2">
                    <h1 className="text-3xl font-semibold tracking-tight text-ink">Acesse sua conta</h1>
                    <p className="mt-2 text-sm text-muted">Entre para continuar com segurança.</p>
                </div>
                <Field>
                    <FieldLabel htmlFor="fieldgroup-email" className="text-xs font-medium text-muted">
                        E-mail
                    </FieldLabel>
                    <TextField
                        id="fieldgroup-email"
                        type="email"
                        placeholder="name@example.com"
                        required
                        {...form.register('email')}
                    />
                </Field>
                <Field>
                    <FieldLabel htmlFor="fieldgroup-password" className="text-xs font-medium text-muted">
                        Senha
                    </FieldLabel>
                    <TextField
                        id="fieldgroup-password"
                        placeholder="********"
                        type="password"
                        required
                        {...form.register('password')}
                    />
                    {error && <div className="h-3 w-full text-xs font-mono text-red-400 mt-1">{error}</div>}
                    <div className="w-full text-right mt-1">
                        <Link
                            href="/forgot-password"
                            className="text-right text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                        >
                            Esqueceu sua senha?
                        </Link>
                    </div>
                </Field>
                <Field orientation="vertical" className="w-full pt-2">
                    <Button type="submit" disabled={transition || !form.formState.isValid} className="w-full">
                        {transition ? 'Entrando...' : 'Entrar'}
                    </Button>
                    <div className="w-full text-center mt-3">
                        <Link
                            href="/register"
                            className="text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                        >
                            Criar uma conta
                        </Link>
                        <span className="mx-2 text-muted" aria-hidden="true">
                            ·
                        </span>
                        <Link
                            href="/account/unlock"
                            className="text-xs font-medium text-muted transition-colors hover:text-ink"
                        >
                            Desbloquear conta
                        </Link>
                    </div>
                </Field>
            </FieldGroup>
        </form>
    );
}
