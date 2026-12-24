import { Tag } from "lucide-react";
import { motion } from "motion/react";

interface OffersButtonProps {
    onClick: () => void;
}

export default function OffersButton({ onClick }: OffersButtonProps) {
    return (
        <motion.button
            type="button"
            onClick={onClick}
            aria-haspopup="dialog"
            data-testid="floating-offers"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center justify-center gap-0.5 w-14 h-14 rounded-full cursor-pointer bg-(--madrox-gold) text-(--madrox-black) shadow-[0_0_24px_var(--madrox-gold-glow)] transition-colors duration-300 hover:bg-(--madrox-gold-soft)"
        >
            <Tag size={18} strokeWidth={2.25} aria-hidden="true" />
            <span className="text-[11px] font-bold leading-none">Offers</span>
        </motion.button>
    );
}
