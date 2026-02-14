import { useMemo } from "react";
import type { VCardData } from "@/types/vcard";
import { buildVCardString } from "@/lib/vcard";
import { useDebounce } from "./useDebounce";

export function useVCardBuilder(data: VCardData) {
  const debouncedData = useDebounce(data);

  const vCardString = useMemo(
    () => buildVCardString(debouncedData),
    [debouncedData],
  );

  return vCardString;
}
