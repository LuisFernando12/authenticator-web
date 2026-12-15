'use client';
import { TotpGenerateQRCode } from '@/actions/mfa/totp/generate-qrcode';
import { TOTPRegisterForm } from '@/app/_components/totp/totp-register-form';
import { Card } from '@/components/card';
import { RenderSvg } from '@/components/render-svg';
import { toast } from '@/components/ui/toast';
import { RotateCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
export default function MFARegisterPage() {
    const SECONDS_TO_EXPIRE_QR_CODE = 30;
    const [qrCode, setQrCode] = useState<string | null>(null);

    const startQRCodeExpirationTimer = useCallback(async (): Promise<void> => {
        setTimeout(() => {
            setQrCode(null);
        }, SECONDS_TO_EXPIRE_QR_CODE * 1000);
    }, []);
    const generateQRCode = useCallback(async (): Promise<void> => {
        try {
            const data = await TotpGenerateQRCode();
            setQrCode(data);
            startQRCodeExpirationTimer();
        } catch (error) {
            console.error('Failed to fetch QR code', (error instanceof Error && error.message) || '');
            toast.add({
                type: 'error',
                description: 'Failed to fetch QR code',
                timeout: 5000,
            });
        }
    }, [startQRCodeExpirationTimer]);

    useEffect(() => {
        (async () => await generateQRCode())();
    }, [generateQRCode]);
    return (
        <main className="w-full h-auto min-h-screen flex p-10 gap-40">
            <Card
                subtitle="PROTEÇÃO EM DUAS ETAPAS"
                title="Conecte seu app autenticador."
                text="Escaneie o código com um aplicativo compatível e confirme com o primeiro código gerado."
                bottomText={['Identidade segura para seus aplicativos', 'Authenticator']}
            />
            <section className=" w-auto max-w-2/5 min-h-full max-h-full flex justify-center items-center p-10">
                <div className=" w-full flex flex-col gap-3 p-10">
                    <div>
                        <div className="flex gap-1 items-center">
                            <span className="w-4 h-4 text-[11px] text-center rounded-full bg-[#00d2ef] font-bold text-[#09090b]">
                                1
                            </span>
                            <span className="text-[#a1a1a9] font-normal text-sm">Escanear</span>
                            <span className="text-[#a1a1a9] font-normal text-sm">›</span>
                            <span className="w-4 h-4 text-[11px] text-center rounded-full bg-[#00d2ef] font-bold text-[#09090b]">
                                2
                            </span>
                            <span className="text-[#a1a1a9] font-normal text-sm">Confirmar</span>
                        </div>
                    </div>
                    <h2 className="font-semibold text-3xl text-[#f4f4f5] text-start">Configurar TOTP</h2>
                    <p className="text-sm font-normal text-start text-[#a1a1a9]">
                        Use um app autenticador para escanear este código. Se preferir, informe a chave manualmente.
                    </p>
                    <div className="flex items-center gap-4 bg-[#18181b] border border-[#27272a] w-4/5 p-3 rounded-2xl  h-auto">
                        <div className="w-44 flex min-h-30 items-center justify-center ">
                            {(qrCode && <RenderSvg svgString={qrCode} />) || (
                                <button type="button" onClick={generateQRCode}>
                                    <RotateCw className="self-center cursor-pointer w-10 h-10 hover:text-gray-500" />
                                </button>
                            )}
                        </div>
                        <div className="flex flex-col">
                            {qrCode && (
                                <p className="font-normal text-[13px] text-[#A1A1A9]">
                                    Escaneie o código QR com o app autenticador de sua preferência{' '}
                                </p>
                            )}
                            {!qrCode && (
                                <p className="font-normal text-[13px] text-[#A1A1A9]">
                                    Clique no botão ao lado para regerar o código QR
                                </p>
                            )}
                        </div>
                    </div>
                    <TOTPRegisterForm />
                </div>
            </section>
        </main>
    );
}
