import Image from "next/image";
import { RESOURCE_PATHS } from "@/constants/app.constants";
import { OFFERS_CAMPAIGN } from "@/constants/offers.constants";

interface OffersCoverProps {
  onContinue: () => void;
}

// The artwork is drawn wider than the dialog on phones, see .offers-cover in globals.css.
const ART_SIZES = "(min-width: 1072px) 1024px, 175vw";

export default function OffersCover({ onContinue }: OffersCoverProps) {
  return (
    <div className="offers-cover absolute inset-0 overflow-hidden rounded-lg">
      {/* Takes the initial focus, otherwise a button is highlighted when the dialog opens by itself. */}
      <h2
        tabIndex={-1}
        ref={(node) => node?.setAttribute("autofocus", "")}
        className="sr-only"
      >
        {OFFERS_CAMPAIGN.title}
      </h2>
      {/* The same image twice: once masked to its headline and once to the hands, so both fit any dialog shape. */}
      <Image
        src={RESOURCE_PATHS.offer_front}
        alt={`${OFFERS_CAMPAIGN.title}, up to ${OFFERS_CAMPAIGN.maxDiscount}% off`}
        width={1283}
        height={856}
        sizes={ART_SIZES}
        preload
        className="offers-cover-headline"
      />
      <Image
        src={RESOURCE_PATHS.offer_front}
        alt=""
        width={1283}
        height={856}
        sizes={ART_SIZES}
        preload
        className="offers-cover-hands"
      />
      <div className="offers-cover-action">
        <button
          type="button"
          onClick={onContinue}
          data-testid="offers-continue"
          className="offers-continue w-full cursor-pointer rounded-xl px-6 py-3.5 text-xl font-bold text-(--offers-ink) sm:text-2xl"
        >
          Continue
        </button>
        <p className="mt-3 text-sm text-white">
          Limited time offer
          <br />
          {OFFERS_CAMPAIGN.validity}
        </p>
      </div>
    </div>
  );
}
