'use server';
import api from '@/config/api';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function requireAuth(): Promise<void> {
    console.log('kmfksdmfg');
    const cookiesStore = await cookies();
    const hasAccessToken = cookiesStore.has('access_token');
    if (!hasAccessToken) {
        redirect('/');
    }
    const accessToken = cookiesStore.get('access_token')?.value;
    const { status } = await api.get('/me', {
        validateStatus: (status) => status === 200 || status === 401,
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });
    if (status !== 200) {
        redirect('/api/auth/logout');
    }
    return;
}

export async function requireAuthOrMFAToken(path: string): Promise<void> {
    const cookiesStore = await cookies();
    switch (path) {
        case '/mfa/totp/verify':
            if (!cookiesStore.has('mfa_access_token')) return redirect('/');
            break;
        default:
            await requireAuth();
            break;
    }
    return;
}
