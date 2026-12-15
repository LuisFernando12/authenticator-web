import { Card } from '@/components/card';

interface AuthLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export function AuthLayout({ children, title }: AuthLayoutProps) {
    return (
        <main className="mx-auto grid min-h-screen w-full max-w-[1600px] grid-cols-1 gap-5 p-4 lg:grid-cols-2 lg:p-5">
            <Card
                subtitle="Sua identidade, sob seu controle"
                title="Segurança que acompanha você."
                text="Gerencie seus acessos com transparência e mantenha suas contas protegidas."
                bottomText={['Proteção ativa em todos os seus dispositivos']}
            />
            <section className="flex min-h-[680px] items-center justify-center px-4 py-10 sm:px-10">
                <div className="w-full max-w-[410px]">
                    {title && <p className="mb-6 text-xs font-semibold uppercase tracking-[.14em] text-accent">{title}</p>}
                    {children}
                </div>
            </section>
        </main>
    );
}
