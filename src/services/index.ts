import type {
  AvailabilityQuery,
  AvailabilityResult,
  EnquiryInput,
  EnquiryReceipt,
  GoogleReview,
  GoogleReviewSummary,
  InstagramPost,
  InstagramService,
  PmsService,
  ReviewsService,
} from "./types";

/**
 * Demo implementations. They return clearly flagged demonstration data and
 * never claim a confirmed reservation, real availability or real reviews.
 * Swap these for HTTP clients that call the backend once it exists.
 */

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export const pms: PmsService = {
  async getAvailability({ propertySlug, from, to }: AvailabilityQuery): Promise<AvailabilityResult> {
    const days: AvailabilityResult["days"] = {};
    const start = new Date(from);
    const end = new Date(to);
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const key = d.toISOString().slice(0, 10);
      days[key] = hash(propertySlug + key) % 5 === 0 ? "unavailable" : "available";
    }
    return { source: "demo", isDemo: true, days };
  },
  async submitEnquiry(input: EnquiryInput): Promise<EnquiryReceipt> {
    void input;
    return { status: "received-demo", reference: `DEMO-${Date.now().toString(36).toUpperCase()}` };
  },
};

export const reviews: ReviewsService = {
  async getSummary(): Promise<GoogleReviewSummary> {
    return { verified: false, rating: null, count: null, profileUrl: null };
  },
  async getLatest(): Promise<GoogleReview[]> {
    return [];
  },
};

export const instagram: InstagramService = {
  async getRecentPosts(): Promise<InstagramPost[]> {
    return [];
  },
};

export type * from "./types";
