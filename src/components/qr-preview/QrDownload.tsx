import { Button } from "@/components/ui/button";
import { useDownloadQr } from "@/hooks/useDownloadQr";
import { Download, FileImage } from "lucide-react";
import type { RefObject } from "react";

interface QrDownloadProps {
  qrRef: RefObject<HTMLDivElement | null>;
  disabled: boolean;
  filename?: string;
}

export function QrDownload({ qrRef, disabled, filename = "qr-code" }: QrDownloadProps) {
  const { downloadAsPng, downloadAsSvg } = useDownloadQr(qrRef);

  return (
    <div className="flex gap-2">
      <Button
        onClick={() => downloadAsPng(`${filename}.png`)}
        disabled={disabled}
        variant="default"
        className="flex-1"
      >
        <Download className="size-4" />
        PNG
      </Button>
      <Button
        onClick={() => downloadAsSvg(`${filename}.svg`)}
        disabled={disabled}
        variant="default"
        className="flex-1"
      >
        <FileImage className="size-4" />
        SVG
      </Button>
    </div>
  );
}
