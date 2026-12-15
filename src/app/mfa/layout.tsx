import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
    const cookie = await cookies();
    if (!cookie.has('mfa_access_token')) {
        redirect('/login');
    }
    return <>{children}</>;
}
