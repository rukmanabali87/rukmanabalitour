export const SITE_URL = "https://www.rukmanabalitour.com";

export const COMPANY_NAME = "Rukmana Bali Tour";
export const LEGAL_ENTITY = "PT. Rejeki Utama Kencana";
export const ADMIN_WHATSAPP = "6287862207901";
export const ADMIN_WHATSAPP_DISPLAY = "+62 878-6220-7901";
export const ADMIN_EMAIL = "info@rukmanabalitour.com";
export const OFFICE_ADDRESS = "Jl. Mangut No.19, Carangsari, Kec. Petang, Kabupaten Badung, Bali 80353";
export const TRIPADVISOR_REVIEW_URL = "https://www.tripadvisor.com/Attraction_Review-g297701-d14982630-Reviews-Rukmana_Bali_Tour-Ubud_Gianyar_Regency_Bali.html";

// ============================================================================
// PENGATURAN KURS MATA UANG SATU PINTU (Ubah angka di bawah ini kapan saja)
// Seluruh tampilan harga ~USD dan ~AUD di Home, Packages, Detail Produk,
// Kalkulator Booking, Checkout, dan Meta Google akan otomatis ikut berubah.
// ============================================================================
export const USD_RATE = 18360; // 1 USD dalam Rupiah (IDR)
export const AUD_RATE = 11900; // 1 AUD dalam Rupiah (IDR)

export const toUsd = (idrAmount) => {
    const val = Number(idrAmount) || 0;
    return val > 0 ? Math.max(1, Math.round(val / USD_RATE)) : 0;
};

export const toAud = (idrAmount) => {
    const val = Number(idrAmount) || 0;
    return val > 0 ? Math.max(1, Math.round(val / AUD_RATE)) : 0;
};

// Helper: Ambil harga terendah & tertinggi yang akurat dari SELURUH opsi paket
export const getPriceBoundsFromMap = (productPrices, slug) => {
    const productPriceData = productPrices?.[slug];
    if (!productPriceData) return { low: 0, high: 0 };

    const allPrices = Object.values(productPriceData)
        .flatMap((group) => Object.values(group))
        .map(Number)
        .filter((n) => Number.isFinite(n) && n > 0);

    if (allPrices.length === 0) return { low: 0, high: 0 };

    return {
        low: Math.min(...allPrices),
        high: Math.max(...allPrices),
    };
};

// ============================================================================
// GOOGLE ADS & GOOGLE TAG CONFIGURATION (PT. Rejeki Utama Kencana)
// Kosongkan string ("") atau ubah lewat .env.local jika ingin mengganti akun.
// ============================================================================
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "";
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "AW-18453106195";
export const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ?? "GT-NCNV3WLQ";

export const GOOGLE_ADS_CONVERSION_LABELS = {
    purchaseOnline: process.env.NEXT_PUBLIC_GADS_LABEL_PURCHASE || "",
    bookingPayOnSpot: process.env.NEXT_PUBLIC_GADS_LABEL_PAY_ON_SPOT || "",
    whatsappClick: process.env.NEXT_PUBLIC_GADS_LABEL_WHATSAPP || "",
};
