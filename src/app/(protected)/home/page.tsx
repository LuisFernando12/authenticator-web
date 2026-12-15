import { Button } from '@/components';
import { Card } from '@/components/card';
import { Check } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = { title: 'Perfil' };
export default async function HomePage() {
    return (
        <section className="w-full min-h-screen bg-background flex gap-6 p-6">
            <Card
                subtitle="Sua identidade, sob seu controle"
                title="Segurança que acompanha você."
                text="Gerencie seus acessos com transparência e mantenha suas contas protegidas."
                bottomText={['Proteção ativa em todos os seus dispositivos']}
            />

            <section className="flex flex-col gap-4">
                <div className="flex flex-col">
                    <div className="bg-[#053345] w-10 h-10 rounded-md p-2.5 flex items-center justify-center">
                        <Check color="#00d2ef" />
                    </div>
                    <h3>AUTENTICAÇÃO CONCLUÍDA</h3>
                    <h2>Você está conectado.</h2>
                    <p>Sua identidade foi confirmada e a sessão está pronta</p>
                    <div className=" flex gap-3 items-center">
                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                        <span>Sessão protegida com autenticação segura</span>
                    </div>
                </div>

                <div className="flex flex-col">
                    <strong>Dispositivo atual</strong>
                    <span>Navegador seguro · Agora </span>
                </div>

                <div className="flex flex-col gap-3">
                    <Button size="lg">Voltar ao inicio</Button>
                    <Button variant="secondary" size="lg">
                        Configurar MFA com TOTP
                    </Button>
                    <Button variant="secondary" size="lg">
                        Cadastrar client OAuth
                    </Button>
                </div>
            </section>
        </section>
    );
}
