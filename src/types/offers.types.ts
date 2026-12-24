export interface Offer {
    name: string;
    audience: string;
    originalPrice: number;
    price: number;
    /** Advertised discount, as printed on the campaign flyer. */
    discount: number;
    included: string[];
    bonus: string[];
}

export interface OfferService {
    id: string;
    label: string;
    offers: [Offer, Offer];
}
