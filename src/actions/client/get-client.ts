import api from '../../config/api';
import { cookies } from 'next/headers';

export const getClient = async (id: string) => {
    try {
        const cookieStore = await cookies();
        const accessToken = cookieStore.get('access_token')?.value;
        if (!accessToken) throw new Error('Authentication required');
        const response = await api.get(`/client/${id}`, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
        return response.data;
    } catch (error) {
        throw new Error('Invalid credentials', { cause: error });
    }
};
