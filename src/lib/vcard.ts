import type { VCardData } from "@/types/vcard";

export function buildVCardString(data: VCardData): string {
  const lines: string[] = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${data.lastName};${data.firstName};;;`,
    `FN:${data.firstName} ${data.lastName}`,
  ];

  if (data.company) lines.push(`ORG:${data.company}`);
  if (data.title) lines.push(`TITLE:${data.title}`);
  if (data.phone) lines.push(`TEL;TYPE=WORK,VOICE:${data.phone}`);
  if (data.mobile) lines.push(`TEL;TYPE=CELL:${data.mobile}`);
  if (data.email) lines.push(`EMAIL;TYPE=INTERNET:${data.email}`);
  if (data.website) lines.push(`URL:${data.website}`);

  if (data.street || data.city || data.state || data.zip || data.country) {
    lines.push(
      `ADR;TYPE=WORK:;;${data.street ?? ""};${data.city ?? ""};${data.state ?? ""};${data.zip ?? ""};${data.country ?? ""}`,
    );
  }

  if (data.bloodGroup) lines.push(`X-BLOODGROUP:${data.bloodGroup}`);
  if (data.emergencyContactName)
    lines.push(`X-EMERGENCY-CONTACT:${data.emergencyContactName}`);
  if (data.emergencyContactPhone)
    lines.push(`X-EMERGENCY-PHONE:${data.emergencyContactPhone}`);

  if (data.note) lines.push(`NOTE:${data.note}`);

  lines.push("END:VCARD");
  return lines.join("\n");
}
