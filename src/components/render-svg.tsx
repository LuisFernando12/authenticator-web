interface SvgProps {
    svgString: string;
}
export function RenderSvg({ svgString }: SvgProps) {
    return <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: svgString }} />;
}
