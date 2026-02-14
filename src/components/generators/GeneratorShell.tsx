import { useRef, useState } from "react";
import type { VCardData } from "@/types/vcard";
import type { QrCustomization } from "@/types/qr";
import { DEFAULT_CUSTOMIZATION } from "@/constants/defaults";
import { useVCardBuilder } from "@/hooks/useVCardBuilder";
import { VCardForm } from "./VCardForm";
import { QrPreview } from "@/components/qr-preview/QrPreview";
import { QrCustomizationPanel } from "@/components/qr-preview/QrCustomization";
import { QrDownload } from "@/components/qr-preview/QrDownload";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const EMPTY_VCARD: VCardData = { firstName: "", lastName: "" };

export function GeneratorShell() {
  const [vCardData, setVCardData] = useState<VCardData>(EMPTY_VCARD);
  const [customization, setCustomization] = useState<QrCustomization>(DEFAULT_CUSTOMIZATION);
  const qrRef = useRef<HTMLDivElement>(null);

  const vCardString = useVCardBuilder(vCardData);
  const hasData = vCardData.firstName.trim() !== "" || vCardData.lastName.trim() !== "";
  const encodedValue = hasData ? vCardString : "";
  const namePart = `${vCardData.firstName.trim()}${vCardData.lastName.trim()}`;
  const filename = namePart ? `${namePart}VCard` : "qr-code";

  return (
    <div className="grid gap-8 lg:h-full lg:grid-cols-[1fr_320px]">
      <Card className="flex flex-col lg:min-h-0">
        <CardHeader>
          <CardTitle>vCard Details</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 lg:overflow-y-auto">
          <VCardForm data={vCardData} onChange={setVCardData} />
        </CardContent>
      </Card>

      <div className="space-y-6 lg:min-h-0 lg:overflow-y-auto">
        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <QrPreview
              ref={qrRef}
              value={encodedValue}
              customization={customization}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customize</CardTitle>
          </CardHeader>
          <CardContent>
            <QrCustomizationPanel
              customization={customization}
              onChange={setCustomization}
            />
          </CardContent>
        </Card>

        <QrDownload qrRef={qrRef} disabled={!hasData} filename={filename} />
      </div>
    </div>
  );
}
