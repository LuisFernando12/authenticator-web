import { Button as ButtonPrimitive } from '@base-ui/react/button';

import { cn } from '@/lib/utils';
type VariantType = 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
type SizeType = 'lg' | 'sm' | 'xs' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg' | 'default';
interface Props {
    variant?: VariantType;
    size?: SizeType;
}
function Button({ className, variant = 'default', size = 'default', ...props }: ButtonPrimitive.Props & Props) {
    const buttonVariants = {
        variants: {
            variant: {
                default:
                    'bg-accent text-background font-semibold disabled:bg-accent-hover hover:bg-accent-hover shadow-xs',
                secondary: 'bg-surface text-ink border-line font-semibold ',
                outline:
                    'border-zinc-800 bg-zinc-950 text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100 transition-colors',
                ghost: 'hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50',
                destructive:
                    'bg-danger/10 text-danger hover:bg-danger/20 focus-visible:border-danger/40 focus-visible:ring-danger/20 dark:bg-danger/20 dark:hover:bg-danger/30 dark:focus-visible:ring-danger/40',
                link: 'text-primary underline-offset-4 hover:underline',
            },
            size: {
                default: 'h-10 gap-1.5 p-4',
                xs: 'h-6 gap-1 rounded-xs p-2 text-xs  ',
                sm: 'h-7 gap-1 rounded-sm p-2.5 text-[0.8rem] ',
                lg: 'h-12 gap-1.5 p-4',
                icon: 'size-8',
                'icon-xs':
                    "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
                'icon-sm': 'size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg',
                'icon-lg': 'size-9',
            },
        },
    };
    return (
        <ButtonPrimitive
            data-slot="button"
            className={cn(
                ` flex items-center justify-center rounded-md border border-transparent text-sm font-medium hover:translate-y-[-1.5px]`,
                buttonVariants.variants.variant[variant],
                buttonVariants.variants.size[size],
                className,
            )}
            {...props}
        />
    );
}

export { Button };
