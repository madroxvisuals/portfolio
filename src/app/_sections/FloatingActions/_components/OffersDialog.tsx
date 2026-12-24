import Image from "next/image";
import { X } from "lucide-react";
import { useRef, useState } from "react";
import { Instrument_Serif } from "next/font/google";
import type { KeyboardEvent, RefObject } from "react";
import { RESOURCE_PATHS } from "@/constants/app.constants";
import OfferCard from "@/app/_sections/FloatingActions/_components/OfferCard";
import { OFFER_SERVICES, OFFERS_CAMPAIGN } from "@/constants/offers.constants";

interface OffersDialogProps {
    ref: RefObject<HTMLDialogElement | null>;
}

const instrumentSerif = Instrument_Serif({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-offers",
});

export default function OffersDialog({ ref }: OffersDialogProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const close = () => ref.current?.close();

    const selectTab = (index: number) => {
        setActiveIndex(index);
        scrollRef.current?.scrollTo({ top: 0 });
    };

    const handleTabKeyDown = (event: KeyboardEvent) => {
        const last = OFFER_SERVICES.length - 1;
        const targets: Record<string, number> = {
            ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
            ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
            Home: 0,
            End: last,
        };
        const next = targets[event.key];
        if (next === undefined) return;

        event.preventDefault();
        selectTab(next);
        tabRefs.current[next]?.focus();
    };

    return (
        <dialog
            ref={ref}
            aria-labelledby="offers-title"
            data-testid="offers-dialog"
            // The content fills the dialog, so a click on the element itself is a click on the backdrop.
            onClick={(event) => event.target === event.currentTarget && close()}
            className={`offers-dialog ${instrumentSerif.variable} m-auto w-[calc(100%-1.5rem)] max-w-5xl max-h-none overflow-visible bg-transparent text-(--offers-ink)`}
        >
            <div className="relative mt-8 flex max-h-[calc(100dvh-5rem)] flex-col">
                <Image
                    src={RESOURCE_PATHS.offer_seal}
                    alt=""
                    width={80}
                    height={82}
                    className="pointer-events-none absolute -top-9 left-1/2 z-10 w-16 -translate-x-1/2 sm:-top-10 sm:w-20"
                />

                <header className="shrink-0 rounded-t-lg bg-(--offers-crimson) px-3 pt-8 text-white sm:px-8 sm:pt-9">
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close offers"
                        data-testid="offers-close"
                        className="absolute right-2 top-2 grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/15"
                    >
                        <X size={22} aria-hidden="true" />
                    </button>

                    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 px-1 sm:px-0">
                        <div>
                            {/* Takes the initial focus, otherwise the close button is highlighted when the dialog opens by itself. */}
                            <h2
                                id="offers-title"
                                tabIndex={-1}
                                ref={(node) => node?.setAttribute("autofocus", "")}
                                className="font-offers text-4xl leading-none text-(--offers-cream) sm:text-5xl"
                            >
                                {OFFERS_CAMPAIGN.title}
                            </h2>
                            <p className="mt-2 text-sm text-white/90">{OFFERS_CAMPAIGN.tagline}</p>
                        </div>
                        <div className="flex flex-wrap items-baseline gap-x-3 sm:block sm:text-right">
                            <p className="font-offers text-2xl leading-none text-(--offers-cream) sm:text-3xl">
                                Up to {OFFERS_CAMPAIGN.maxDiscount}% off
                            </p>
                            <p className="text-sm text-white/90 sm:mt-2">{OFFERS_CAMPAIGN.validity}. T&amp;C apply.</p>
                        </div>
                    </div>

                    <div
                        role="tablist"
                        aria-label="Services"
                        onKeyDown={handleTabKeyDown}
                        className="mt-4 grid grid-cols-4 gap-1 max-[374px]:-mx-1.5 sm:mt-6"
                    >
                        {OFFER_SERVICES.map((service, index) => {
                            const selected = index === activeIndex;
                            return (
                                <button
                                    key={service.id}
                                    ref={(node) => {
                                        tabRefs.current[index] = node;
                                    }}
                                    type="button"
                                    role="tab"
                                    id={`offers-tab-${service.id}`}
                                    aria-selected={selected}
                                    aria-controls={`offers-panel-${service.id}`}
                                    tabIndex={selected ? 0 : -1}
                                    onClick={() => selectTab(index)}
                                    data-testid={`offers-tab-${service.id}`}
                                    className={`offers-tab min-h-12 cursor-pointer rounded-t-md py-2 text-[11px] max-[374px]:text-[10px] leading-tight font-bold transition-colors min-[400px]:text-xs sm:text-sm ${
                                        selected
                                            ? "bg-(--offers-paper) text-(--offers-ink)"
                                            : "bg-black/20 text-white hover:bg-black/35"
                                    }`}
                                >
                                    {service.label}
                                </button>
                            );
                        })}
                    </div>
                </header>

                {/* From md up, panels share one grid cell so the dialog keeps its height when the tab changes. */}
                <div
                    ref={scrollRef}
                    className="grid min-h-0 overflow-y-auto overscroll-contain rounded-b-lg bg-(--offers-paper)"
                >
                    {OFFER_SERVICES.map((service, index) => (
                        <div
                            key={service.id}
                            role="tabpanel"
                            id={`offers-panel-${service.id}`}
                            aria-labelledby={`offers-tab-${service.id}`}
                            data-testid={`offers-panel-${service.id}`}
                            className={`[grid-area:1/1] divide-y divide-(--offers-ink)/20 md:grid-cols-2 md:divide-x md:divide-y-0 content-start md:content-stretch md:py-6 ${
                                index === activeIndex ? "grid" : "hidden md:grid md:invisible"
                            }`}
                        >
                            {service.offers.map((offer) => (
                                <OfferCard key={offer.name} offer={offer} serviceLabel={service.label} />
                            ))}
                        </div>
                    ))}
                </div>

            </div>
        </dialog>
    );
}
