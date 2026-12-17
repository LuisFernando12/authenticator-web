'use server';
import api from '@/config/api';
import { AxiosError } from 'axios';
import { cookies } from 'next/headers';

export const TotpGenerateQRCode = async () => {
    const cookiesStore = await cookies();

    if (!cookiesStore.get('access_token')) {
        throw new Error('Access token not found');
    }

    try {
        const response = await api.get('/mfa/totp/qr-code', {
            headers: {
                Authorization: `Bearer ${cookiesStore.get('access_token')?.value}`,
            },
        });

        return response.data;
    } catch (error) {
        if (error instanceof AxiosError && error.status === 400) return { message: 'TOTP already registered' };
        throw new Error('Failed to generate TOTP QR code', { cause: error });
    }
};
