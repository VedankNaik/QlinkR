import type { QrPayload, QrType } from "@/types/qr";
import { buildVCardString } from "./vcard";

const encoders: Record<QrType, (data: never) => string> = {
  vcard: (data) => buildVCardString(data),
  url: (data: { url: string }) => data.url,
  wifi: (data: { ssid: string; password: string; encryption: string }) =>
    `WIFI:T:${data.encryption};S:${data.ssid};P:${data.password};;`,
  email: (data: { to: string; subject?: string; body?: string }) =>
    `mailto:${data.to}?subject=${encodeURIComponent(data.subject ?? "")}&body=${encodeURIComponent(data.body ?? "")}`,
  sms: (data: { phone: string; message?: string }) =>
    `smsto:${data.phone}:${data.message ?? ""}`,
  text: (data: { text: string }) => data.text,
};

export function encodePayload(payload: QrPayload): string {
  const encoder = encoders[payload.type] as (data: typeof payload.data) => string;
  return encoder(payload.data);
}
