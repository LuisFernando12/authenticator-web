'use client';
import { TotpGenerateQRCode } from '@/actions/mfa/totp/generate-qrcode';
import { TOTPRegisterForm } from '@/app/_components/totp/totp-register-form';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { RenderSvg } from '@/components/render-svg';
import { toast } from '@/components/ui/toast';
import { RotateCw } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
export default function MFARegisterPage() {
    const SECONDS_TO_EXPIRE_QR_CODE = 300;
    const navigate = useRouter();
    const [qrCode, setQrCode] = useState<string | null>(null);
    const expirationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const startQRCodeExpirationTimer = useCallback((): void => {
        if (expirationTimer.current) clearTimeout(expirationTimer.current);
        expirationTimer.current = setTimeout(() => {
            setQrCode(null);
        }, SECONDS_TO_EXPIRE_QR_CODE * 1000);
    }, []);
    const generateQRCode = useCallback(async (): Promise<void> => {
        try {
            const data = await TotpGenerateQRCode();
            if (typeof data !== 'string' && typeof data === 'object' && Object.hasOwn(data, 'message')) {
                toast.add({
                    type: 'error',
                    description: data.message,
                    timeout: 5000,
                });
                return navigate.back();
            }
            setQrCode(data);
            startQRCodeExpirationTimer();
        } catch {
            toast.add({
                type: 'error',
                description: 'Failed to fetch QR code',
                timeout: 5000,
            });
        }
    }, [startQRCodeExpirationTimer, navigate]);

    useEffect(() => {
        (async () => await generateQRCode())();
    }, [generateQRCode]);

    useEffect(
        () => () => {
            if (expirationTimer.current) clearTimeout(expirationTimer.current);
        },
        [],
    );
    return (
        <AuthLayout story={authStories.totpSetup}>
            <section className="flex w-full flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-muted">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-xs font-bold text-background">
                        1
                    </span>
                    <span>Escanear</span>
                    <span aria-hidden="true">›</span>
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-xs font-bold text-background">
                        2
                    </span>
                    <span>Confirmar</span>
                </div>
                <h2 className="text-3xl font-semibold text-ink">Configurar TOTP</h2>
                <p className="text-sm text-muted">
                    Use um app autenticador para escanear este código e confirme com o primeiro código gerado.
                </p>
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row">
                    <div className="flex min-h-36 w-36 shrink-0 items-center justify-center rounded-md bg-qr-papper p-2">
                        {(qrCode && <RenderSvg svgString={qrCode} />) || (
                            <button
                                type="button"
                                onClick={generateQRCode}
                                aria-label="Gerar novo código QR"
                                className="text-accent hover:text-accent-hover"
                            >
                                <RotateCw className="h-8 w-8" />
                            </button>
                        )}
                    </div>
                    <p className="text-center text-[13px] text-muted sm:text-left">
                        {qrCode
                            ? 'Escaneie com o app autenticador de sua preferência.'
                            : 'O código expirou. Gere um novo código QR para continuar.'}
                    </p>
                </div>
                <TOTPRegisterForm />
            </section>
        </AuthLayout>
    );
}
