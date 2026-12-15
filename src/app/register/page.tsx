import { UserForm } from '@/app/_components/user-form';
import { AuthLayout } from '@/components/auth-layout';

export default function Register(): React.ReactElement {
    return (
        <AuthLayout>
            <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
                <UserForm />
            </div>
        </AuthLayout>
    );
}
