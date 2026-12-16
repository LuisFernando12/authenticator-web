import { LoginForm } from '@/app/_components/login-form';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';

export default async function Home() {
    return (
        <AuthLayout story={authStories.identity}>
            <LoginForm type="default" />
        </AuthLayout>
    );
}
