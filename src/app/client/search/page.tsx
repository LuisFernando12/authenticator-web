import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { ClientSearchForm } from '@/app/_components/client-search-form';
import Link from 'next/link';

export default function ClientSearchPage() {
    return (
        <AuthLayout story={authStories.clientSearch}>
            <div className="mb-5 inline-flex rounded-full border border-accent/30 bg-accent-soft px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-accent">
                Client OAuth
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">Buscar client</h1>
            <p className="mb-6 mt-3 text-sm leading-relaxed text-muted">
                Informe o identificador para revisar redirects, escopos e tipo de cliente.
            </p>
            <ClientSearchForm />
            <div className="mt-5 text-center">
                <Link href="/client" className="text-sm font-medium text-accent hover:text-accent-hover">
                    Cadastrar uma aplicação
                </Link>
            </div>
        </AuthLayout>
    );
}
