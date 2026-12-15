import { TOTPVerifyForm } from '@/app/_components/totp/totp-verify-form';
import { Card } from '@/components/card';
import { Lock } from 'lucide-react';

export default function MFAVefifyPage() {
    return (
        <main className=" w-full h-auto min-h-screen flex p-10 gap-40">
            <Card
                title="Acesso seguro, sem complicação."
                subtitle="IDENTIDADE PROTEGIDA"
                text="Uma camada confiável entre você e os serviços que fazem parte do seu dia."
                bottomText={['Privacidade em primeiro lugar', '© 2026']}
            />
            <section className=" w-auto max-w-2/5 min-h-full max-h-full flex justify-center items-center p-10">
                <div className=" w-full flex flex-col gap-3 p-10">
                    <div className="bg-[#053345] w-12 h-12 flex justify-center items-center rounded-md">
                        <Lock color="#00d2ef" />
                    </div>
                    <h3 className="text-[#00d2ef] font-bold text-[13px] text-start">Etapa adicional</h3>
                    <h2 className="font-semibold text-3xl text-[#f4f4f5] text-start">Confirme que é você</h2>
                    <p className="text-sm font-normal text-start text-[#a1a1a9]">
                        Digite o código de 6 dígitos do seu aplicativo autenticador.
                    </p>
                    <TOTPVerifyForm />
                </div>
            </section>
        </main>
    );
}
