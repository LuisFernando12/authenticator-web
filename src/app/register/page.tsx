import { UserForm } from '@/app/_components/user-form';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';

export default function Register(): React.ReactElement {
    return (
        <AuthLayout story={authStories.identity}>
            <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
                <UserForm />
            </div>
        </AuthLayout>
    );
}
