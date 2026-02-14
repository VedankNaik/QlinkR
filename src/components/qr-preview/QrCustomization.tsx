import type { QrCustomization } from "@/types/qr";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info } from "lucide-react";

interface QrCustomizationProps {
  customization: QrCustomization;
  onChange: (customization: QrCustomization) => void;
}

export function QrCustomizationPanel({
  customization,
  onChange,
}: QrCustomizationProps) {
  const update = (partial: Partial<QrCustomization>) =>
    onChange({ ...customization, ...partial });

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="qr-size" className="text-sm">
          Export Size: {customization.size}px
        </Label>
        <Slider
          id="qr-size"
          min={128}
          max={512}
          step={16}
          value={[customization.size]}
          onValueChange={([val]) => update({ size: val })}
          className="mt-1"
        />
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <Label htmlFor="fg-color" className="text-sm">
            Foreground
          </Label>
          <input
            id="fg-color"
            type="color"
            value={customization.fgColor}
            onChange={(e) => update({ fgColor: e.target.value })}
            className="mt-1 h-9 w-full cursor-pointer rounded border"
          />
        </div>
        <div className="flex-1">
          <Label htmlFor="bg-color" className="text-sm">
            Background
          </Label>
          <input
            id="bg-color"
            type="color"
            value={customization.bgColor}
            onChange={(e) => update({ bgColor: e.target.value })}
            className="mt-1 h-9 w-full cursor-pointer rounded border"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center gap-1">
          <Label htmlFor="error-level" className="text-sm">
            Error Correction
          </Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="size-3.5 cursor-help text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-60 text-xs">
                <strong>Low:</strong> Smallest QR, least protection.<br />
                <strong>Medium:</strong> Good balance, recommended.<br />
                <strong>Quartile:</strong> Better for printed QR codes.<br />
                <strong>High:</strong> Best for adding a logo over the QR.
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Select
          value={customization.errorCorrection}
          onValueChange={(value) =>
            update({
              errorCorrection: value as QrCustomization["errorCorrection"],
            })
          }
        >
          <SelectTrigger className="mt-1 w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="L">Low (7%)</SelectItem>
            <SelectItem value="M">Medium (15%)</SelectItem>
            <SelectItem value="Q">Quartile (25%)</SelectItem>
            <SelectItem value="H">High (30%)</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
