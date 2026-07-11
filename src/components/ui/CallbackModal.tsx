"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Phone, ChevronDown, Radio } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import ReactCountryFlag from "react-country-flag";

// Country codes
const COUNTRY_CODES = [
    { code: "+91", country: "India", iso: "IN" },
    { code: "+1", country: "USA/Canada", iso: "US" },
    { code: "+44", country: "UK", iso: "GB" },
    { code: "+61", country: "Australia", iso: "AU" },
    { code: "+971", country: "UAE", iso: "AE" },
    { code: "+65", country: "Singapore", iso: "SG" },
    { code: "+49", country: "Germany", iso: "DE" },
    { code: "+33", country: "France", iso: "FR" },
    { code: "+81", country: "Japan", iso: "JP" },
];

// Time slots
const TIME_SLOTS = [
    { value: "anytime", label: "ANYTIME", description: "ASAP" },
    { value: "morning", label: "MORNING", description: "0900 - 1200" },
    { value: "afternoon", label: "AFTERNOON", description: "1200 - 1700" },
    { value: "evening", label: "EVENING", description: "1700 - 2100" },
];

interface CallbackModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CallbackModal({ isOpen, onClose }: CallbackModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        countryCode: "+91",
        preferredTime: "anytime",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const { showToast } = useToast();

    // Close dropdown on outside click
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Success
            setIsSuccess(true);
            showToast("UPLINK ESTABLISHED", "success");
            
            setTimeout(() => {
                setIsSuccess(false);
                onClose();
                setFormData({ name: "", phone: "", countryCode: "+91", preferredTime: "anytime", message: "" });
            }, 3000);
        } catch {
            showToast("CONNECTION FAILED", "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Input Styles
    const inputWrapperClass = "relative group";
    const labelClasses = "block text-[10px] font-mono uppercase tracking-widest text-accent mb-2 opacity-70";
    const inputClasses = "w-full bg-transparent border-b border-black/20 dark:border-white/20 py-2 text-sm font-mono text-black dark:text-white placeholder-black/20 dark:placeholder-white/20 focus:border-accent focus:outline-none transition-colors rounded-none caret-accent";

    // Portal to body to avoid parent transform issues (e.g. framer motion)
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
        return () => setMounted(false);
    }, []);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 bg-white/80 dark:bg-black/80 backdrop-blur-sm z-[99999]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            className="pointer-events-auto relative w-full max-w-md bg-white dark:bg-black border border-black/10 dark:border-white/10 overflow-hidden shadow-2xl"
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        >
                            {/* HUD Decor */}
                            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-accent z-20" />
                            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-accent z-20" />
                            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-accent z-20" />
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-accent z-20" />

                            {/* Header */}
                            <div className="relative p-6 border-b border-black/10 dark:border-white/10 flex justify-between items-center bg-black/5 dark:bg-white/5">
                                <div>
                                    <h3 className="text-lg font-bold text-black dark:text-white uppercase tracking-wider flex items-center gap-2">
                                        <Radio className="w-4 h-4 text-accent animate-pulse" />
                                        VOICE UPLINK
                                    </h3>
                                    <p className="text-[10px] font-mono text-black/40 dark:text-white/40 tracking-widest mt-1">SECURE CHANNEL // ENCRYPTED</p>
                                </div>
                                <button onClick={onClose} className="text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
                                {isSuccess ? (
                                    <motion.div 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-center py-8"
                                    >
                                        <div className="w-16 h-16 border-2 border-accent rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
                                            <Check className="w-8 h-8" />
                                        </div>
                                        <h4 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider mb-2">SIGNAL LOCKED</h4>
                                        <p className="font-mono text-xs text-black/50 dark:text-white/50">STAND BY FOR INCOMING TRANSMISSION.</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Name */}
                                        <div className={inputWrapperClass}>
                                            <label className={labelClasses}>{'// IDENTITY'}</label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="ENTER_NAME"
                                                className={inputClasses}
                                            />
                                        </div>

                                        {/* Phone */}
                                        <div className={inputWrapperClass}>
                                            <label className={labelClasses}>{'// FREQUENCY (PHONE)'}</label>
                                            <div className="flex gap-4">
                                                    {/* Custom Futuristic Dropdown */}
                                                    <div className="relative w-24" ref={dropdownRef}>
                                                        <button
                                                            type="button"
                                                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                                            className="w-full h-full bg-transparent border-b border-black/20 dark:border-white/20 py-2 text-sm font-mono text-black dark:text-white focus:outline-none flex items-center justify-between group"
                                                        >
                                                            <div className="flex items-center gap-2">
                                                                <ReactCountryFlag 
                                                                    countryCode={COUNTRY_CODES.find(c => c.code === formData.countryCode)?.iso || "IN"}
                                                                    svg
                                                                    style={{ width: '1em', height: '1em' }}
                                                                />
                                                                <span>{formData.countryCode}</span>
                                                            </div>
                                                            <ChevronDown className={`w-3 h-3 text-black/50 dark:text-white/50 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                                                        </button>

                                                        <AnimatePresence>
                                                            {isDropdownOpen && (
                                                                <motion.div
                                                                    initial={{ opacity: 0, y: -10 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    exit={{ opacity: 0, y: -10 }}
                                                                    className="absolute top-full left-0 w-48 bg-white/90 dark:bg-black/90 border border-black/20 dark:border-white/20 backdrop-blur-xl z-50 max-h-48 overflow-y-auto custom-scrollbar"
                                                                >
                                                                    {COUNTRY_CODES.map((c) => (
                                                                        <button
                                                                            key={c.code}
                                                                            type="button"
                                                                            onClick={() => {
                                                                                setFormData({ ...formData, countryCode: c.code });
                                                                                setIsDropdownOpen(false);
                                                                            }}
                                                                            className="w-full text-left px-3 py-2 text-xs font-mono text-black dark:text-white hover:bg-black/10 dark:hover:bg-white/10 flex items-center gap-3 transition-colors border-b border-black/5 dark:border-white/5"
                                                                        >
                                                                            <ReactCountryFlag countryCode={c.iso} svg />
                                                                            <span className="opacity-50">{c.code}</span>
                                                                            <span>{c.country}</span>
                                                                        </button>
                                                                    ))}
                                                                </motion.div>
                                                            )}
                                                        </AnimatePresence>
                                                    </div>
                                                <input
                                                    type="tel"
                                                    required
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    placeholder="000-000-0000"
                                                    className={inputClasses}
                                                />
                                            </div>
                                        </div>

                                        {/* Time Slot */}
                                        <div className={inputWrapperClass}>
                                            <label className={labelClasses}>{'// MISSION WINDOW'}</label>
                                            <div className="grid grid-cols-2 gap-2 mt-2">
                                                {TIME_SLOTS.map((slot) => (
                                                    <button
                                                        key={slot.value}
                                                        type="button"
                                                        onClick={() => setFormData({ ...formData, preferredTime: slot.value })}
                                                        className={`p-2 border text-left transition-all ${
                                                            formData.preferredTime === slot.value 
                                                                ? "border-accent bg-accent/10 text-accent" 
                                                                : "border-black/10 dark:border-white/10 text-black/40 dark:text-white/40 hover:border-black/30 dark:hover:border-white/30"
                                                        }`}
                                                    >
                                                        <div className="text-[10px] font-mono font-bold">{slot.label}</div>
                                                        <div className="text-[9px] font-mono opacity-60">{slot.description}</div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Action */}
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full mt-6 py-4 bg-accent hover:bg-accent/90 text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? (
                                                <span>ESTABLISHING LINK...</span>
                                            ) : (
                                                <>
                                                    <Phone className="w-3 h-3" />
                                                    INITIATE_CALL
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>,
        document.body
    );
}
