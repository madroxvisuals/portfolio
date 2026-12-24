import Image from "next/image";
import { RESOURCE_PATHS } from "@/constants/app.constants";
import { OFFER_SERVICES, OFFERS_CAMPAIGN } from "@/constants/offers.constants";

interface OffersCoverProps {
  onContinue: () => void;
}

export default function OffersCover({ onContinue }: OffersCoverProps) {
  return (
    <div className="offers-cover absolute inset-0 overflow-hidden rounded-lg">
      <div className="offers-cover-layout">
        {/* Takes the initial focus, otherwise a button is highlighted when the dialog opens by itself. */}
        <h2
          tabIndex={-1}
          ref={(node) => node?.setAttribute("autofocus", "")}
          className="sr-only"
        >
          {OFFERS_CAMPAIGN.title}
        </h2>
        {/* Always shown whole: the layout around it adapts, the image is never cropped. */}
        <Image
          src={RESOURCE_PATHS.offer_front}
          alt={`${OFFERS_CAMPAIGN.title}, up to ${OFFERS_CAMPAIGN.maxDiscount}% off. ${OFFERS_CAMPAIGN.tagline}. Limited time offer, ${OFFERS_CAMPAIGN.validity}.`}
          sizes="(min-width: 1048px) 1024px, 100vw"
          preload
          className="offers-cover-art"
        />
        <div className="offers-cover-panel">
          {/* Only on narrow screens, where the image's own small print is too small to read. */}
          <div className="offers-cover-details">
            <p className="font-offers text-2xl leading-tight sm:text-3xl">
              {OFFERS_CAMPAIGN.tagline}
            </p>
            <p className="offers-cover-services mt-3 text-sm leading-relaxed">
              {OFFER_SERVICES.map((service) => service.label).join(", ")}
            </p>
            <p className="mt-3 text-sm font-bold">{OFFERS_CAMPAIGN.validity}</p>
          </div>
          <button
            type="button"
            onClick={onContinue}
            data-testid="offers-continue"
            className="offers-continue cursor-pointer rounded-xl px-6 py-3.5 text-xl font-bold text-(--offers-ink) sm:text-2xl"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
