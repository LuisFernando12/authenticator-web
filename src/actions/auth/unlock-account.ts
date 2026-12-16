'use server';

import api from '@/config/api';
import { AxiosError } from 'axios';

export async function unlockAccount(code: string): Promise<void> {
    try {
        const response = await api.post('/unblock-account', {
            code: Number(code),
        });
        if (response.status === 400) {
            throw new Error('Invalid code');
        }
    } catch (error) {
        if (error instanceof AxiosError) throw new Error(error.message);
        throw new Error('Error to unlock account', { cause: error });
    }
}
