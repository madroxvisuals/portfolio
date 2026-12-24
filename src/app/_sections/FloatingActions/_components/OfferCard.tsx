import { FaWhatsapp } from "react-icons/fa6";
import type { Offer } from "@/types/offers.types";
import { WHATSAPP_URL } from "@/constants/footer.constants";

interface OfferCardProps {
    offer: Offer;
    serviceLabel: string;
    onClaim: (subject: string, message: string) => void;
}

// Written as on the flyer. Instrument Serif has no ₹ glyph, so the symbol would fall back to another font.
const formatPrice = (amount: number) => `${amount.toLocaleString("en-IN")}/-`;

export default function OfferCard({ offer, serviceLabel, onClaim }: OfferCardProps) {
    const message = [
        "Hi Madrox Visuals, I'd like to claim this New Year offer.",
        "",
        `Service: ${serviceLabel}`,
        `Package: ${offer.name}`,
        `Price: Rs. ${formatPrice(offer.price)}`,
    ].join("\n");
    const lists = [
        { title: "What's included", items: offer.included },
        { title: "Exclusive bonus", items: offer.bonus },
    ];

    return (
        <article className="flex flex-col px-5 py-7 sm:px-8 md:py-0">
            <h3 className="text-xl leading-tight font-bold">{offer.name}</h3>
            <p className="mt-2 text-sm leading-normal md:min-h-[3lh] lg:min-h-[2lh]">{offer.audience}</p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
                <p className="font-offers text-5xl leading-none">
                    <span className="sr-only">Offer price in rupees </span>
                    {formatPrice(offer.price)}
                </p>
                <p className="font-offers text-2xl leading-none">
                    <span className="sr-only">Original price in rupees </span>
                    <s className="decoration-(--offers-crimson) decoration-1">{formatPrice(offer.originalPrice)}</s>
                </p>
                <p className="font-offers rounded-full bg-(--offers-ink) px-3 py-1 text-lg leading-none text-(--offers-cream)">
                    {offer.discount}% off
                </p>
            </div>

            <div className="mt-6 mb-6 grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {lists.map(({ title, items }) => (
                    <div key={title}>
                        <h4 className="text-sm font-bold">{title}</h4>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-snug marker:text-(--offers-crimson)">
                            {items.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="mt-auto flex gap-2">
                <button
                    type="button"
                    onClick={() => onClaim(`New Year offer: ${offer.name}`, message)}
                    aria-label={`Claim this offer: ${offer.name}`}
                    className="flex-1 cursor-pointer rounded-sm bg-(--offers-ink) px-4 py-3.5 text-center font-bold text-(--offers-cream) transition-colors hover:bg-(--offers-crimson)"
                >
                    Claim this offer
                </button>
                <a
                    href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Claim on WhatsApp"
                    aria-label={`Claim on WhatsApp: ${offer.name}`}
                    className="grid w-13 shrink-0 place-items-center rounded-sm border border-(--offers-ink) transition-colors hover:bg-(--offers-ink) hover:text-(--offers-cream)"
                >
                    <FaWhatsapp size={24} aria-hidden="true" />
                </a>
            </div>
        </article>
    );
}
