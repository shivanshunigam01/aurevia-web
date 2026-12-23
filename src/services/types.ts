/**
 * Integration contracts for the future Node.js backend.
 *
 * Architecture rules:
 * - Atlas PMS is the ONLY authoritative source for availability, rates and reservations.
 * - Google Calendar mirrors PMS bookings for operations; it never confirms a reservation.
 * - All credentials live server-side (route handlers / backend). The browser only ever
 *   talks to our own /api endpoints, never to Atlas, Google or Instagram directly.
 */

export type ISODate = string; // YYYY-MM-DD

export interface AvailabilityQuery {
  propertySlug: string;
  from: ISODate;
  to: ISODate;
}

export type DayStatus = "available" | "unavailable" | "unknown";

export interface AvailabilityResult {
  source: "atlas-pms" | "demo";
  /** Demo results must never be shown as real availability. */
  isDemo: boolean;
  days: Record<ISODate, DayStatus>;
}

export interface EnquiryInput {
  name: string;
  email: string;
  phone: string;
  destination?: string;
  propertySlug?: string;
  checkIn?: ISODate;
  checkOut?: ISODate;
  guests?: number;
  preference?: string;
  message?: string;
}

export interface EnquiryReceipt {
  /** An enquiry is a request, never a confirmed reservation. */
  status: "received-demo" | "received";
  reference: string;
}

export interface PmsService {
  getAvailability(q: AvailabilityQuery): Promise<AvailabilityResult>;
  submitEnquiry(input: EnquiryInput): Promise<EnquiryReceipt>;
}

export interface CalendarSyncService {
  /** One-way mirror PMS -> Google Calendar. Never used to decide availability. */
  mirrorReservation(reservationId: string): Promise<void>;
}

export interface GoogleReviewSummary {
  verified: boolean;
  rating: number | null;
  count: number | null;
  profileUrl: string | null;
}

export interface GoogleReview {
  author: string;
  rating: number;
  text: string;
  publishedAt: ISODate;
}

export interface ReviewsService {
  getSummary(): Promise<GoogleReviewSummary>;
  getLatest(limit: number): Promise<GoogleReview[]>;
}

export interface InstagramPost {
  id: string;
  permalink: string;
  mediaUrl: string;
  caption: string;
}

export interface InstagramService {
  getRecentPosts(limit: number): Promise<InstagramPost[]>;
}

export interface PaymentService {
  /** Future: create a server-side payment intent only after PMS holds the dates. */
  createIntent(reservationHoldId: string): Promise<{ clientSecret: string }>;
}
