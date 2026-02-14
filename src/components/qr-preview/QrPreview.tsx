import { forwardRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import type { QrCustomization } from "@/types/qr";
import { QrCode } from "lucide-react";

interface QrPreviewProps {
  value: string;
  customization: QrCustomization;
}

export const QrPreview = forwardRef<HTMLDivElement, QrPreviewProps>(
  ({ value, customization }, ref) => {
    if (!value) {
      return (
        <div className="flex size-64 flex-col items-center justify-center rounded-lg border border-dashed text-muted-foreground">
          <QrCode className="mb-2 size-10" />
          <p className="text-sm">Fill in details to generate QR</p>
        </div>
      );
    }

    return (
      <div ref={ref} className="inline-block max-w-full overflow-hidden rounded-lg bg-white p-4">
        <QRCodeSVG
          value={value}
          size={256}
          fgColor={customization.fgColor}
          bgColor={customization.bgColor}
          level={customization.errorCorrection}
          marginSize={customization.marginSize}
        />
      </div>
    );
  },
);

QrPreview.displayName = "QrPreview";
