"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { Copy, Check, Terminal, FileCode, Hash } from "lucide-react";
import { Reveal } from "@/components/layout";
import {
    SiTypescript, SiJavascript, SiPython, SiCss3, SiHtml5,
    SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs,
    SiRust, SiGo, SiCplusplus, SiMarkdown, SiJson
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

// Map languages to icons
const LANGUAGE_ICONS: Record<string, React.ElementType> = {
    TYPESCRIPT: SiTypescript,
    TS: SiTypescript,
    JAVASCRIPT: SiJavascript,
    JS: SiJavascript,
    PYTHON: SiPython,
    PY: SiPython,
    CSS: SiCss3,
    HTML: SiHtml5,
    REACT: SiReact,
    TSX: SiReact,
    JSX: SiReact,
    NEXT: SiNextdotjs,
    TAILWIND: SiTailwindcss,
    NODE: SiNodedotjs,
    RUST: SiRust,
    GO: SiGo,
    CPP: SiCplusplus,
    "C++": SiCplusplus,
    JAVA: FaJava,
    BASH: Terminal,
    SHELL: Terminal,
    SH: Terminal,
    ZSH: Terminal,
    JSON: SiJson,
    MARKDOWN: SiMarkdown,
    MD: SiMarkdown,
    SQL: Hash,
};

// Map to full display names
const DISPLAY_NAMES: Record<string, string> = {
    TYPESCRIPT: "TypeScript",
    TS: "TypeScript",
    JAVASCRIPT: "JavaScript",
    JS: "JavaScript",
    PYTHON: "Python",
    PY: "Python",
    CSS: "CSS",
    HTML: "HTML",
    REACT: "React",
    TSX: "TypeScript",
    JSX: "JavaScript",
    NEXT: "Next.js",
    TAILWIND: "Tailwind",
    NODE: "Node.js",
    RUST: "Rust",
    GO: "Go",
    CPP: "C++",
    "C++": "C++",
    JAVA: "Java",
    BASH: "Terminal",
    SHELL: "Terminal",
    SH: "Terminal",
    ZSH: "Terminal",
    JSON: "JSON",
    MARKDOWN: "Markdown",
    MD: "Markdown",
    SQL: "SQL",
    TXT: "Plain Text",
    TEXT: "Plain Text",
    code: "Code",
    CODE: "Code"
};

// Extract language from a class string
const extractLang = (cls: string) => {
    if (!cls) return null;
    const match = /(?:language|lang)-(\S+)/i.exec(cls);
    if (match) return match[1].toUpperCase();

    const commonLangs = ['JAVASCRIPT', 'TYPESCRIPT', 'PYTHON', 'CSS', 'HTML', 'BASH', 'JSON', 'SQL', 'GO', 'RUST', 'JAVA', 'TS', 'JS', 'PY', 'TSX', 'JSX', 'C++', 'CPP', 'C#', 'CS'];
    const found = cls.toUpperCase().split(/\s+/).find(c => commonLangs.includes(c));
    return found || null;
};

// Clean inherited classes (strip inline styles coming from MDXComponents)
const cleanClassName = (cls: string) => {
    if (!cls) return "";
    const forbidden = [
        "bg-black/5", "dark:bg-white/10", 
        "border", "border-black/5", "dark:border-white/5",
        "rounded", "px-1.5", "py-0.5", "text-accent",
        "font-mono", "text-sm"
    ];
    return cls.split(' ').filter(c => !forbidden.includes(c)).join(' ');
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CodeBlock = ({ children, ...props }: any) => {
    const [isCopied, setIsCopied] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Extract potential code element and props
    const codeElement = children?.props ? children : null;
    const codeProps = useMemo(() => codeElement?.props || {}, [codeElement]);

    // Robust Language Detection
    const detectedLanguage = useMemo(() => {
        // 1. Check data-language on direct props
        if (props["data-language"]) return props["data-language"].toUpperCase();

        // 2. Check direct className
        if (props.className) {
            const extracted = extractLang(props.className);
            if (extracted) return extracted;
        }

        // 3. Check inner code element props (most common in MDX)
        if (codeProps["data-language"]) return codeProps["data-language"].toUpperCase();
        if (codeProps.className) {
            const extracted = extractLang(codeProps.className);
            if (extracted) return extracted;
        }

        // 4. Fallback for array children (rare but possible)
        if (Array.isArray(children)) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const firstChild = children.find((c: any) => c?.props?.className || c?.props?.["data-language"]);
            if (firstChild) {
                if (firstChild.props?.["data-language"]) return firstChild.props["data-language"].toUpperCase();
                if (firstChild.props?.className) return extractLang(firstChild.props.className);
            }
        }

        return "CODE";
    }, [children, props, codeProps]);

    const [language, setLanguage] = useState(detectedLanguage);
    const Icon = LANGUAGE_ICONS[detectedLanguage] || FileCode;

    // Fallback: DOM Extraction after mount (for edge cases)
    useEffect(() => {
        if (language === "CODE" && containerRef.current) {
            // Check container data attribute
            const containerData = containerRef.current.querySelector('[data-language]')?.getAttribute('data-language');
            if (containerData) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setLanguage(containerData.toUpperCase());
                return;
            }

            // Check code tag
            const codeTag = containerRef.current.querySelector('code');
            if (codeTag) {
                const codeLang = codeTag.getAttribute('data-language') || extractLang(codeTag.className);
                if (codeLang) setLanguage(codeLang.toUpperCase());
            }
        }
    }, [language]);



    const handleCopy = async () => {
        // Prefer copying text from the ref to avoid getting extra UI text
        if (!containerRef.current) return;

        // Find the actual code element or fallback to container text
        const codeElement = containerRef.current.querySelector('code') || containerRef.current;
        const text = codeElement.innerText || "";

        try {
            await navigator.clipboard.writeText(text);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    return (
        <Reveal mode="slide" direction="up">
            <div className="code-block-wrapper relative w-full my-10 group/block">
                
                {/* Outer Glow Effect */}
                <div className="absolute -inset-[1px] bg-gradient-to-r from-accent/20 via-transparent to-accent/20 rounded-xl opacity-50 blur-sm group-hover/block:opacity-100 transition-opacity duration-500" />
                
                {/* Main Container */}
                <div className="relative z-10 rounded-xl overflow-hidden border border-black/10 dark:border-white/5 !bg-white dark:!bg-zinc-900 backdrop-blur-md shadow-2xl">
                    
                    {/* Futuristic Header */}
                    <div className="flex items-center justify-between px-3 md:px-4 py-2.5 md:py-3 bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/5">
                        <div className="flex items-center gap-4">
                            {/* Window Controls - Hidden on mobile to save space */}
                            <div className="hidden sm:flex gap-1.5 opacity-60">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80 shadow-[0_0_5px_rgba(239,68,68,0.5)]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 shadow-[0_0_5px_rgba(234,179,8,0.5)]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80 shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
                            </div>

                            {/* Language Badge */}
                            {/* Language Badge */}
                            {/* Language Badge */}
                            <div className="relative flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/50 dark:bg-zinc-900/80 border border-black/5 dark:border-white/10 shadow-sm backdrop-blur-md ring-1 ring-black/5 dark:ring-white/5 group-hover:ring-accent/20 transition-all duration-300">
                                {/* Inner Glow */}
                                <div className="absolute inset-0 rounded-full bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                
                                <Icon className="w-3.5 h-3.5 text-accent relative z-10" />
                                <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-zinc-600 dark:text-zinc-400 group-hover:text-accent transition-colors duration-300 relative z-10">
                                    {DISPLAY_NAMES[language] || language}
                                </span>
                            </div>
                        </div>

                        {/* Copy Action */}
                        <button
                            onClick={handleCopy}
                            aria-label={isCopied ? "Copied" : "Copy code"}
                            className={`
                                group/btn flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-md transition-all duration-300 border
                                ${isCopied 
                                    ? "bg-green-500/10 text-green-500 border-green-500/20" 
                                    : "bg-black/5 dark:bg-white/5 text-black dark:text-white/60 hover:text-accent hover:border-accent/30 border-transparent"}
                            `}
                        >
                            {isCopied ? (
                                <Check className="w-3.5 h-3.5 md:w-4 md:h-4" />
                            ) : (
                                <Copy className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover/btn:scale-110 transition-transform" />
                            )}
                        </button>
                    </div>

                    {/* Code Content */}
                    <div ref={containerRef} className="relative p-4 md:p-8 overflow-x-auto custom-scrollbar">
                        {/* Optional Grid Background */}
                        {/* Grid overlay removed */}
                        
                        <div className="relative font-mono text-xs sm:text-sm md:text-base leading-relaxed text-black dark:text-gray-300">
                             <div className="
                                whitespace-pre
                                [&>pre]:!m-0 [&>pre]:!p-0 [&>pre]:!bg-transparent [&>pre]:!border-0 [&>pre]:!outline-none
                                [&_code]:!font-normal [&_span]:!font-normal
                                [&_pre]:!bg-transparent [&_code]:!bg-transparent [&_span]:!bg-transparent [&_div]:!bg-transparent
                            ">
                                <code className={`${cleanClassName(codeProps.className || "")} !bg-transparent !p-0 !m-0 block min-w-full`}>
                                    {codeProps.children || children}
                                </code>
                            </div>
                        </div>
                    </div>
                    
                    {/* Bottom Status Bar */}
                    <div className="h-1 w-full bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-50" />
                </div>
            </div>
        </Reveal>
    );
};
