import { useMemo } from "react";
import type { QrCustomization, QrPayload } from "@/types/qr";
import { encodePayload } from "@/lib/qr-payloads";
import { DEFAULT_CUSTOMIZATION } from "@/constants/defaults";

export function useQrGenerator(
  payload: QrPayload,
  customization: QrCustomization = DEFAULT_CUSTOMIZATION,
) {
  const encodedValue = useMemo(() => encodePayload(payload), [payload]);

  return { encodedValue, customization };
}
