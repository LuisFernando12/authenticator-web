import { Suspense } from 'react';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { ForgotPasswordSteps } from '../_components/forgot-password/forgot-password-steps';

export default function ForgotPassword(): React.ReactElement {
    return (
        <Suspense
            fallback={
                <AuthLayout story={authStories.identity}>
                    <div className="text-sm text-muted">Carregando…</div>
                </AuthLayout>
            }
        >
            <ForgotPasswordSteps />
        </Suspense>
    );
}
