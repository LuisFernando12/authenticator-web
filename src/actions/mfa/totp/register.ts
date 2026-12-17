'use server';
import api from '@/config/api';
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
        const response = await api.post(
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

        if (response.status !== 200) {
            throw new Error('Failed to register TOTP', { cause: response });
        }
    } catch (error) {
        throw new Error((error instanceof Error && error.message) || 'Error to register TOTP', { cause: error });
    }
    return;
};
