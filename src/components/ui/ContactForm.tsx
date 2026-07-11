"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticElement } from "@/components/motion/MagneticElement";
import { ArrowUpRight } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { triggerConfetti } from "@/lib/confetti";

interface ContactFormProps {
    className?: string;
}

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm({ className = "" }: ContactFormProps) {
    const [formState, setFormState] = useState<FormState>("idle");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const { showToast } = useToast();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setFormState("submitting");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_ACCESS_KEY",
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    from_name: "Portfolio Contact",
                }),
            });

            const result = await response.json();

            if (result.success) {
                setFormState("success");
                setFormData({ name: "", email: "", message: "" });
                showToast("TRANSMISSION SUCCESSFUL", "success");
                triggerConfetti();
            } else {
                setFormState("error");
                showToast("TRANSMISSION FAILED", "error");
            }
        } catch {
            setFormState("error");
            showToast("NETWORK ERROR", "error");
        }
    };

    // Futuristic Input Styles
    const inputWrapperClass = "relative group";
    const labelClasses = "block text-xs md:text-[10px] font-mono uppercase tracking-widest text-accent mb-2 opacity-70 group-focus-within:opacity-100 transition-opacity";
    const inputClasses = "w-full bg-transparent border-b border-black/20 dark:border-white/20 py-3 text-sm md:text-base font-mono text-black dark:text-white placeholder-black/20 dark:placeholder-white/20 focus:border-accent focus:outline-none transition-colors rounded-none caret-accent";

    return (
        <div className={`w-full ${className}`}>
            <AnimatePresence mode="wait">
                {formState === "success" ? (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-accent/10 border border-accent p-8 text-center"
                    >
                        <div className="text-4xl mb-4 text-accent animate-pulse">✓</div>
                        <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">TRANSMISSION RECEIVED</h4>
                        <p className="font-mono text-xs opacity-70 mb-6">STAND BY FOR RESPONSE...</p>
                        <button 
                            onClick={() => setFormState("idle")}
                            className="text-[10px] font-mono uppercase tracking-widest text-accent border-b border-accent hover:opacity-80 pb-1"
                        >
                            [ INIT_NEW_MESSAGE ]
                        </button>
                    </motion.div>
                ) : (
                    <motion.form
                        key="form"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Name Input */}
                            <div className={inputWrapperClass}>
                                <label htmlFor="name" className={labelClasses}>{'// IDENTITY_NAME'}</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="ENTER_NAME"
                                    className={inputClasses}
                                    disabled={formState === "submitting"}
                                    autoComplete="off"
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-px bg-accent group-focus-within:w-full transition-all duration-500" />
                            </div>

                            {/* Email Input */}
                            <div className={inputWrapperClass}>
                                <label htmlFor="email" className={labelClasses}>{'// CONTACT_PROTOCOL (EMAIL)'}</label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="ENTER_EMAIL"
                                    className={inputClasses}
                                    disabled={formState === "submitting"}
                                    autoComplete="off"
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-px bg-accent group-focus-within:w-full transition-all duration-500" />
                            </div>
                        </div>

                        {/* Message Input */}
                        <div className={inputWrapperClass}>
                            <label htmlFor="message" className={labelClasses}>{'// DATA_PACKET (MESSAGE)'}</label>
                            <textarea
                                id="message"
                                required
                                rows={4}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                placeholder="ENTER_DATA..."
                                className={`${inputClasses} resize-none min-h-[120px]`}
                                disabled={formState === "submitting"}
                            />
                            <div className="absolute bottom-0 left-0 w-0 h-px bg-accent group-focus-within:w-full transition-all duration-500" />
                        </div>

                        {/* Error Output */}
                        {formState === "error" && (
                            <motion.p className="text-red-500 font-mono text-xs mt-2 uppercase">
                                ERROR: TRANSMISSION_FAILED. RE-ATTEMPT.
                            </motion.p>
                        )}

                        <div className="pt-4">
                            <MagneticElement strength={0.1}>
                                <button
                                    type="submit"
                                    disabled={formState === "submitting"}
                                    className="group relative w-full px-8 py-5 bg-zinc-100 dark:bg-white text-black dark:text-black font-bold uppercase tracking-widest text-xs hover:bg-zinc-200 dark:hover:bg-zinc-200 border border-zinc-200 dark:border-transparent transition-all overflow-hidden"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-3">
                                        {formState === "submitting" ? (
                                            "TRANSMITTING..."
                                        ) : (
                                            <>
                                                <span>EXECUTE_SEND</span>
                                                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                            </>
                                        )}
                                    </span>
                                </button>
                            </MagneticElement>
                        </div>
                    </motion.form>
                )}
            </AnimatePresence>
        </div>
    );
}
