import { X } from "lucide-react";
import type { RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { Instrument_Serif } from "next/font/google";
import { CONTACT_FORM_FIELDS } from "@/types/app.types";
import OffersTabs from "@/app/_sections/FloatingActions/_components/OffersTabs";
import OffersCover from "@/app/_sections/FloatingActions/_components/OffersCover";

interface OffersDialogProps {
    ref: RefObject<HTMLDialogElement | null>;
}

const instrumentSerif = Instrument_Serif({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-offers",
});

export default function OffersDialog({ ref }: OffersDialogProps) {
    const [showTabs, setShowTabs] = useState(false);
    // Counts closings. Used as a key, so every opening starts on the first tab again.
    const [visit, setVisit] = useState(0);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const lastClaimRef = useRef("");

    // The Continue button is gone by now, so move the focus to the title.
    useEffect(() => {
        if (showTabs) titleRef.current?.focus();
    }, [showTabs]);

    const close = () => ref.current?.close();

    // Fills in the footer's contact form with the chosen offer and takes the visitor there.
    const claimOffer = (subject: string, message: string) => {
        // Closing first unlocks page scrolling, and stops the dialog from taking the focus back afterwards.
        close();

        const nameInput = document.getElementById(CONTACT_FORM_FIELDS.NAME) as HTMLInputElement | null;
        const subjectInput = document.getElementById(CONTACT_FORM_FIELDS.SUBJECT) as HTMLInputElement | null;
        const messageInput = document.getElementById(CONTACT_FORM_FIELDS.MESSAGE) as HTMLTextAreaElement | null;
        if (!nameInput || !subjectInput || !messageInput) return;

        // Replaces the previously claimed offer, but keeps anything the visitor typed.
        const ownText = messageInput.value.replace(lastClaimRef.current, "").trim();
        subjectInput.value = subject;
        messageInput.value = ownText ? `${message}\n\n${ownText}` : message;
        lastClaimRef.current = message;

        nameInput.form?.scrollIntoView();
        nameInput.focus({ preventScroll: true });
    };

    return (
        <dialog
            ref={ref}
            aria-labelledby="offers-title"
            data-testid="offers-dialog"
            // The content fills the dialog, so a click on the element itself is a click on the backdrop.
            onClick={(event) => event.target === event.currentTarget && close()}
            // Every opening starts from the cover.
            onClose={() => {
                setShowTabs(false);
                setVisit((count) => count + 1);
            }}
            className={`offers-dialog ${instrumentSerif.variable} m-auto w-[calc(100%-1.5rem)] max-w-5xl max-h-none overflow-visible bg-transparent text-(--offers-ink)`}
        >
            <div className="relative mt-8">
                {/* Always laid out, so the cover on top of it has exactly the same size. */}
                <div className={showTabs ? "offers-step" : "invisible"}>
                    <OffersTabs key={visit} titleRef={titleRef} onClaim={claimOffer} />
                </div>
                {!showTabs && <OffersCover onContinue={() => setShowTabs(true)} />}
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close offers"
                    data-testid="offers-close"
                    className="offers-close absolute right-2 top-2 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full text-white transition-colors hover:bg-white/15"
                >
                    <X size={22} aria-hidden="true" />
                </button>
            </div>
        </dialog>
    );
}
