'use server';
import api from '@/config/api';
import { AxiosError } from 'axios';
import { cookies } from 'next/headers';
interface ITotpRegister {
    code: string;
}
export const MfaTotpRegister = async ({ code }: ITotpRegister) => {
    const cookiesStore = await cookies();

    if (!cookiesStore.has('access_token')) {
        throw new Error('Access token not found');
    }
    try {
        await api.post(
            '/mfa/totp/register',
            {
                code,
            },
            {
                headers: {
                    Authorization: `Bearer ${cookiesStore.get('access_token')?.value}`,
                },
            },
        );
    } catch (error) {
        throw new Error((error instanceof AxiosError && error.message) || 'Error to register TOTP', { cause: error });
    }
    return;
};
