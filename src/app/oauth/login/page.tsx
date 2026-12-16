import { OauthQueryParams } from '@/actions/oauth/schemas/login.schema';
import { LoginForm } from '@/app/_components/login-form';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';

export default async function Login({ searchParams }: { searchParams: OauthQueryParams }) {
    const oauthParams = await searchParams;
    return (
        <AuthLayout story={authStories.identity}>
            <LoginForm oauthParams={oauthParams} type="oauth-login" />
        </AuthLayout>
    );
}
