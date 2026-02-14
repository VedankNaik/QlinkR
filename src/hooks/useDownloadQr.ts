import { useCallback, type RefObject } from "react";
import { toPng } from "html-to-image";

export function useDownloadQr(ref: RefObject<HTMLDivElement | null>) {
  const downloadAsPng = useCallback(
    async (filename: string = "qr-code.png") => {
      if (!ref.current) return;
      const dataUrl = await toPng(ref.current, { cacheBust: true });
      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();
    },
    [ref],
  );

  const downloadAsSvg = useCallback(
    (filename: string = "qr-code.svg") => {
      if (!ref.current) return;
      const svgElement = ref.current.querySelector("svg");
      if (!svgElement) return;

      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svgElement);
      const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.download = filename;
      link.href = url;
      link.click();

      URL.revokeObjectURL(url);
    },
    [ref],
  );

  return { downloadAsPng, downloadAsSvg };
}
