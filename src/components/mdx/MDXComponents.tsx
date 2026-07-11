import Link from "next/link";
import Image from "next/image";
import { GravityContainer, MagneticElement, DriftText } from "@/components/motion";
import { Reveal, FracturedSection, AsymmetricGrid, GridItem } from "@/components/layout";
import { CodeBlock } from "./CodeBlock";

export const MDXComponents = {
    // Native overrides
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    a: ({ href, children, ...props }: any) => {
        if (href?.startsWith("/")) {
            return (
                <Link href={href} {...props} className="text-black dark:text-white font-medium hover:text-accent transition-colors border-b border-black/20 dark:border-white/20 hover:border-accent">
                    {children}
                </Link>
            );
        }
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" {...props} className="text-black dark:text-white font-medium hover:text-accent transition-colors border-b border-black/20 dark:border-white/20 hover:border-accent">
                {children}
            </a>
        );
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    img: (props: any) => (
        <Reveal mode="scale" className="my-10 md:my-14">
            <span className="relative block w-full aspect-video rounded-lg overflow-hidden border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
                <Image
                    {...props}
                    alt={props.alt || "MDX Image"}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                />
            </span>
            {props.alt && (
                <span className="block text-center text-xs font-mono text-black dark:text-white/40 mt-3 uppercase tracking-wider">
                    FIG. {props.alt}
                </span>
            )}
        </Reveal>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    h1: (props: any) => <h1 {...props} className="text-3xl md:text-5xl font-bold text-black dark:text-white mt-16 mb-8 tracking-tight" />,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    h2: (props: any) => <h2 {...props} className="text-2xl md:text-3xl font-bold text-black dark:text-white mt-12 mb-6 tracking-tight flex items-center gap-3 before:content-[''] before:w-1 before:h-8 before:bg-accent" />,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    h3: (props: any) => <h3 {...props} className="text-xl md:text-2xl font-bold text-black dark:text-white mt-10 mb-5 tracking-tight" />,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    p: (props: any) => <p {...props} className="mb-6 leading-relaxed text-black dark:text-white/80 font-light text-lg md:text-xl" />,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ul: (props: any) => <ul {...props} className="list-disc list-outside mb-8 ml-6 space-y-3 text-black/80 dark:text-white/80 text-lg font-light marker:text-accent" />,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ol: (props: any) => <ol {...props} className="list-decimal list-outside mb-8 ml-6 space-y-3 text-black/80 dark:text-white/80 text-lg font-light marker:text-accent marker:font-mono" />,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    blockquote: (props: any) => (
        <GravityContainer>
            <blockquote {...props} className="relative pl-8 py-6 my-10 text-xl md:text-2xl italic text-black dark:text-white/70 border-l-2 border-accent bg-black/5 dark:bg-white/5 rounded-r-lg font-serif" />
        </GravityContainer>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    code: (props: any) => (
        <code {...props} className={`${props.className || ""} font-mono text-sm bg-black/5 dark:bg-white/10 text-accent px-1.5 py-0.5 rounded border border-black/5 dark:border-white/5`} />
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    pre: (props: any) => <CodeBlock {...props} />,

    // Custom Components
    Reveal,
    GravityContainer,
    MagneticElement,
    DriftText,
    FracturedSection,
    AsymmetricGrid,
    GridItem,
};
