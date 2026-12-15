import { Brand } from './brand';
interface CardProps {
    title: string;
    subtitle: string;
    text: string;
    bottomText: Array<string>;
}
export const Card = ({ title, subtitle, text, bottomText }: CardProps): React.ReactElement => {
    return (
        <section className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-accent-soft p-8 sm:p-12 lg:min-h-[calc(100vh-40px)]">
            <Brand />

            <div className="flex max-w-xl flex-col items-start gap-4">
                <h3 className="text-sm font-bold text-accent">{subtitle}</h3>
                <h1 className="text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">{title}</h1>
                <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">{text}</p>
                <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-accent"></div>
                    <span className="text-sm text-[#a1a1a9] font-medium">Seus dados são protegidos em cada etapa</span>
                </div>
            </div>

            <div className="flex justify-between">
                <span className="text-sm text-muted">{bottomText[0]}</span>
                {bottomText[1] && <span className="text-sm text-muted">{bottomText[1]}</span>}
            </div>
        </section>
    );
};
