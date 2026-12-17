'use server';
import api from '../../config/api';
import { cookies } from 'next/headers';
import { ClientSchema, ClientSchemaType } from './schema/client.schema';

export const createClient = async (payload: ClientSchemaType) => {
    if (ClientSchema.safeParse(payload).success === false) {
        throw new Error('Error to create client: invalid payload');
    }
    try {
        const cookieStore = await cookies();
        const accessToken = cookieStore.get('access_token')?.value;
        if (!accessToken) throw new Error('Authentication required');
        const response = await api.post(
            '/client',
            {
                ...payload,
            },
            {
                headers: { Authorization: `Bearer ${accessToken}` },
            },
        );
        return response.data;
    } catch {
        throw new Error('Failure to create client, try again later !');
    }
};
