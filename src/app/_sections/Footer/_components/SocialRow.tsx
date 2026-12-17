"use client";

import { motion } from "motion/react";
import Magnetic from "@/app/_sections/Footer/_components/Magnetic";
import { contactRowMotion, SOCIAL_LINKS } from "@/constants/footer.constants";

interface SocialRowProps {
    className?: string;
}

export default function SocialRow({ className = "" }: SocialRowProps) {
    return (
        <motion.div
            {...contactRowMotion}
            className={`flex items-center justify-center flex-wrap gap-4 sm:gap-5 ${className}`}
            data-testid="cta-contact-row"
        >
            {/* Links without a URL yet (e.g. a TODO placeholder) are skipped instead of rendering a dead icon */}
            {SOCIAL_LINKS.filter(({ href }) => href).map(({ label, href, Icon, testId, external }) => (
                <Magnetic
                    key={testId}
                    href={href}
                    aria-label={label}
                    title={label}
                    data-testid={testId}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="group rounded-full focus-visible:outline-none"
                >
                    {/* Magnetic forces inline-block on the anchor, so the circle lives on this span */}
                    <span className="flex items-center justify-center w-12 h-12 rounded-full border border-white/15 text-white/80 transition-colors duration-300 group-hover:text-(--madrox-gold) group-hover:border-(--madrox-gold) group-focus-visible:text-(--madrox-gold) group-focus-visible:border-(--madrox-gold)">
                        <Icon size={18} aria-hidden="true" />
                    </span>
                </Magnetic>
            ))}
        </motion.div>
    );
}
