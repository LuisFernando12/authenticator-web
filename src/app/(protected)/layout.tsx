'use client';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
    // useEffect(() => {
    //     (async () => {
    //         await requireAuth();
    //     })();
    // }, []);
    return <>{children}</>;
}
