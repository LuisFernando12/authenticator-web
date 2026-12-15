import { LoginForm } from '@/app/_components/login-form';
import { AuthLayout } from '@/components/auth-layout';

export default async function Home() {
    return (
        <AuthLayout>
            <LoginForm type="default" />
        </AuthLayout>
    );
}
