'use client';

import { Card } from '@/components/card';

export interface AuthStory {
    subtitle: string;
    title: string;
    text: string;
    footer?: string;
    footerAside?: string;
}

interface AuthLayoutProps {
    children: React.ReactNode;
    title?: string;
    wide?: boolean;
    story: AuthStory;
}

export function AuthLayout({ children, title, wide = true, story }: AuthLayoutProps) {
    return (
        <main
            className={`mx-auto grid min-h-screen w-full max-w-[1600px] grid-cols-1 gap-5 p-4 lg:p-5 ${
                wide ? 'lg:grid-cols-[0.9fr_1.1fr]' : 'lg:grid-cols-2'
            }`}
        >
            <Card
                subtitle={story.subtitle}
                title={story.title}
                text={story.text}
                bottomText={[story.footer ?? '', ...(story.footerAside ? [story.footerAside] : [])]}
            />
            <section className="flex min-h-170 items-center justify-center px-4 py-10 sm:px-10">
                <div className={`w-full ${wide ? 'max-w-130' : 'max-w-102.5'}`}>
                    {title && (
                        <p className="mb-6 text-xs font-semibold uppercase tracking-[.14em] text-accent">{title}</p>
                    )}
                    {children}
                </div>
            </section>
        </main>
    );
}
