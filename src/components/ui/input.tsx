'use client';
import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';

import { cn } from '@/lib/utils';
import { Eye, EyeClosed } from 'lucide-react';

interface InputPasswordProps extends React.ComponentProps<'input'> {
    className?: string;
    type?: string;
}
const InputPassword = ({ className, type, ...props }: InputPasswordProps) => {
    const [showPassword, setShowPassword] = React.useState(false);
    return (
        <div className="relative">
            <InputPrimitive
                type={showPassword ? 'text' : type}
                data-slot="input"
                className={className}
                placeholder={'**************'}
                {...props}
            />
            {!showPassword ? (
                <EyeClosed
                    className="absolute right-2.5 top-1/3 cursor-pointer text-zinc-400 hover:text-zinc-100 transition-colors h-4 w-4"
                    onClick={() => setShowPassword(!showPassword)}
                />
            ) : (
                <Eye
                    className="absolute right-2.5 top-1/3 cursor-pointer text-zinc-400 hover:text-zinc-100 transition-colors h-4 w-4"
                    onClick={() => setShowPassword(!showPassword)}
                />
            )}
        </div>
    );
};
export function TextField({ className, type, ...props }: React.ComponentProps<'input'>) {
    const defaultClasses = `h-12 w-full min-w-0 rounded-md border border-line bg-surface px-3 py-2 outline-0
        text-sm text-zinc-100 placeholder:text-ink focus-visible:border-accent-soft focus:ring-accent-deeep focus-visible:ring-1
         outline-none transition-all disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-red-500/80
        aria-invalid:ring-1 aria-invalid:ring-red-500/30`;
    return type === 'password' ? (
        <InputPassword type={type} data-slot="input" className={cn(defaultClasses, className)} {...props} />
    ) : (
        // <InputPrimitive
        //     type={type}
        //     data-slot="input"
        //     className=""
        //     {...props}
        // />
        <InputPrimitive type={type} data-slot="input" className={cn(defaultClasses, className)} {...props} />
    );
}
