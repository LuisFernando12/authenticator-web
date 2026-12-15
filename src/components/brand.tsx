import { ShieldCheck } from 'lucide-react';
interface Props {
    logged?: boolean;
}
export const Brand = ({ logged }: Props) => {
    return (
        <div className="flex gap-3.5 items-center">
            <div className={`${logged ? 'bg-accent' : 'bg-surface border border-line '}  p-2 rounded-md`}>
                <ShieldCheck />
            </div>
            <h2 className={`font-bold ${logged && 'text-ink'} text-xl`}>Authenticator</h2>
        </div>
    );
};
