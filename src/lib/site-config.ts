export const SITE_CONFIG = {
  brandName: "Abhyas3D",
  marathiBrandName: "अभ्यास 3D",
  legalEntity: "Abhyas3D (Individual / Sole Proprietorship)",
  websiteUrl: "https://abhyas3d.vercel.app",
  supportEmail: "imayur1588@outlook.com",
  supportPhoneDisplay: "+91-8080068204",
  supportPhoneHref: "tel:+918080068204",
  whatsappHref: "https://wa.me/918080068204",
  publicLocation: "Maharashtra, India",
  operatingAddress: "Maharashtra, India - 444705",
  supportHours: "Monday – Saturday, 10:00 AM – 6:00 PM IST",
  policyLastUpdated: "December 11, 2026",
} as const;

export const PRICING_CONFIG = {
  annualRegularPrice: 799,
  boardRevisionPrice: 299,
  couponDiscount: 50,
  boardDiscountedPrice: 249,
  ambassadorCommission: 50,
  boardPassValidity: "Valid till April 30, 2027 (Board Exam Season)",
  fullYearValidity: "2027–28 Academic Year (Class 9 → 10)",
} as const;

export type PassPlanId = "board_2027" | "full_year_2027_28";

export interface PassPlanSpec {
  id: PassPlanId;
  label: string;
  priceRupees: number;
  defaultCouponDiscount: number;
  defaultCommissionRupees: number;
  validUntilIso: string;
  validityLabel: string;
  enabledForCheckout: boolean;
}

export const PASS_PLANS: Record<PassPlanId, PassPlanSpec> = {
  board_2027: {
    id: "board_2027",
    label: "SSC 2027 Board Exam Pass",
    priceRupees: PRICING_CONFIG.boardRevisionPrice,
    defaultCouponDiscount: PRICING_CONFIG.couponDiscount,
    defaultCommissionRupees: PRICING_CONFIG.ambassadorCommission,
    validUntilIso: "2027-04-30T23:59:59+05:30",
    validityLabel: PRICING_CONFIG.boardPassValidity,
    enabledForCheckout: true,
  },
  full_year_2027_28: {
    id: "full_year_2027_28",
    label: "Class 10th Full-Year Pass (2027–28)",
    priceRupees: PRICING_CONFIG.annualRegularPrice,
    defaultCouponDiscount: PRICING_CONFIG.couponDiscount,
    defaultCommissionRupees: PRICING_CONFIG.ambassadorCommission,
    validUntilIso: "2028-04-30T23:59:59+05:30",
    validityLabel: PRICING_CONFIG.fullYearValidity,
    enabledForCheckout: false, // Staged for upcoming Class 9 -> 10 batch; keep ₹299 live right now.
  },
};

export const ACTIVE_CHECKOUT_PLAN_ID: PassPlanId = "board_2027";
