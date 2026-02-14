import { QrCode } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-4">
        <QrCode className="size-7 text-primary" />
        <div>
          <h1 className="text-xl font-bold tracking-tight">QlinkR</h1>
          <p className="text-xs text-muted-foreground">Generate QR codes instantly</p>
        </div>
      </div>
    </header>
  );
}
