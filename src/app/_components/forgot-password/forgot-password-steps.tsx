'use client';

import { useState } from 'react';
import { AuthLayout } from '@/components/auth-layout';
import { authStories } from '@/components/auth-stories';
import { ForgotPasswordForm } from './steps/forgot-password-form';
import { NewPasswordForm } from './steps/new-password-form';
import { FormOTP } from './steps/otp-form';
type Steps = 'email' | 'code' | 'new-password';
export function ForgotPasswordSteps(): React.ReactElement {
    const [step, setNextStep] = useState<Steps>('email');
    const [otpCode, setOtpCode] = useState<number>(0);
    const nextStep = (step: Steps) => {
        setNextStep(step);
    };
    const renderStep = () => {
        switch (step) {
            case 'email':
                return <ForgotPasswordForm nextStep={(value) => value && nextStep('code')} />;
            case 'code':
                return (
                    <FormOTP
                        sendOtp={(value) => {
                            setOtpCode(value);
                            nextStep('new-password');
                        }}
                    />
                );
            case 'new-password':
                return <NewPasswordForm code={otpCode} />;
            default:
                return <ForgotPasswordForm nextStep={(value) => value && nextStep('code')} />;
        }
    };
    const story = step === 'email' ? authStories.identity : authStories.passwordRecovery;

    return <AuthLayout story={story}>{renderStep()}</AuthLayout>;
}
