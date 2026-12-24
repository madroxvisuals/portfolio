"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";
import { WHATSAPP_URL } from "@/constants/footer.constants";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { OFFERS_AUTO_OPEN_DELAY_MS } from "@/constants/offers.constants";
import OffersButton from "@/app/_sections/FloatingActions/_components/OffersButton";
import OffersDialog from "@/app/_sections/FloatingActions/_components/OffersDialog";

export default function FloatingActions() {
    // Starts hidden so it doesn't flash when the page loads already scrolled to the footer.
    const [visible, setVisible] = useState(false);
    const offersRef = useRef<HTMLDialogElement>(null);

    const autoOpenTimerRef = useRef<number>(undefined);

    const openOffers = () => {
        // The visitor got here first, so don't open it on them again.
        window.clearTimeout(autoOpenTimerRef.current);
        if (!offersRef.current?.open) offersRef.current?.showModal();
    };

    // The footer has its own WhatsApp link and contact form, so hide while it is on screen.
    useEffect(() => {
        const footer = document.getElementById("contact");
        if (!footer) return;

        const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
        observer.observe(footer);
        return () => observer.disconnect();
    }, []);

    // Show the offers by themselves shortly after every page load.
    useEffect(() => {
        autoOpenTimerRef.current = window.setTimeout(() => {
            const dialog = offersRef.current;
            if (dialog && !dialog.open) dialog.showModal();
        }, OFFERS_AUTO_OPEN_DELAY_MS);
        return () => window.clearTimeout(autoOpenTimerRef.current);
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <AnimatePresence>
                {visible && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.25 }}
                        className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-40 flex flex-col items-center gap-3 origin-bottom-right"
                    >
                        <OffersButton onClick={openOffers} />
                        <motion.a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Chat on WhatsApp"
                            title="Chat on WhatsApp"
                            data-testid="floating-whatsapp"
                            whileHover={{ scale: 1.08 }}
                            transition={{ duration: 0.25 }}
                            className="flex items-center justify-center w-14 h-14 rounded-full border border-(--madrox-gold)/60 bg-(--madrox-black)/80 backdrop-blur-lg text-(--madrox-gold) shadow-[0_0_24px_var(--madrox-gold-glow)] transition-colors duration-300 hover:bg-(--madrox-gold) hover:text-(--madrox-black) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--madrox-gold)"
                        >
                            <FaWhatsapp size={30} aria-hidden="true" />
                        </motion.a>
                    </motion.div>
                )}
            </AnimatePresence>
            {/* Outside the block above, so reaching the footer can't unmount an open dialog. */}
            <OffersDialog ref={offersRef} />
        </MotionConfig>
    );
}
