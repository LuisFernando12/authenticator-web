import { Suspense } from 'react';
import { AuthLayout } from '@/components/auth-layout';
import { ForgotPasswordSteps } from '../_components/forgot-password/forgot-password-steps';

export default function ForgotPassword(): React.ReactElement {
    return (
        <AuthLayout>
                <Suspense fallback={<div className="text-zinc-400 font-mono text-xs">Loading...</div>}>
                    <ForgotPasswordSteps />
                </Suspense>
        </AuthLayout>
    );
}
