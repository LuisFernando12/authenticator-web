'use server';
import api from '@/config/api';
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

        if (response.status !== 200) {
            throw new Error('Failed to generate TOTP QR code', { cause: response });
        }

        return response.data;
    } catch (error) {
        throw new Error('Failed to generate TOTP QR code', { cause: error });
    }
};
