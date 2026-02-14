import type { VCardData } from "./vcard";

export type QrType = "vcard" | "url" | "wifi" | "email" | "sms" | "text";

export type QrPayload =
  | { type: "vcard"; data: VCardData }
  | { type: "url"; data: { url: string } }
  | {
      type: "wifi";
      data: { ssid: string; password: string; encryption: "WPA" | "WEP" | "nopass" };
    }
  | { type: "email"; data: { to: string; subject?: string; body?: string } }
  | { type: "sms"; data: { phone: string; message?: string } }
  | { type: "text"; data: { text: string } };

export interface QrCustomization {
  size: number;
  fgColor: string;
  bgColor: string;
  errorCorrection: "L" | "M" | "Q" | "H";
  marginSize: number;
}
