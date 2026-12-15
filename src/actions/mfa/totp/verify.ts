'use server';
import api from '@/config/api';
import { AxiosError } from 'axios';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
interface IVerifyResponse {
    access_token: string;
    refresh_token: string;
    expiresAt: string;
}
export const MfaTOTPVerify = async (code: string) => {
    const cookiesStore = await cookies();

    if (!cookiesStore.has('mfa_access_token')) {
        throw new Error('MFA Access token not found');
    }
    try {
        const { data } = await api.post<IVerifyResponse>(
            '/mfa/totp/verify',
            {
                code,
            },
            {
                headers: {
                    Authorization: `Bearer ${cookiesStore.get('mfa_access_token')?.value}`,
                },
            },
        );
        const { access_token, refresh_token, expiresAt } = data;
        cookiesStore.set('access_token', access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
        });
        cookiesStore.set('refresh_token', refresh_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            expires: new Date(expiresAt),
        });
        cookiesStore.delete('mfa_access_token');
    } catch (error) {
        if (error instanceof AxiosError) {
            if (error.status === 401) {
                cookiesStore.delete('mfa_access_token');
                return redirect('/login');
            }
        }
        throw error;
    }
    return;
};
