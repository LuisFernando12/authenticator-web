'use client';
import { requireAuthOrMFAToken } from '@/feature/auth/authenticate';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    useEffect(() => {
        (async () => await requireAuthOrMFAToken(pathname))();
    }, [pathname]);
    return <>{children}</>;
}
