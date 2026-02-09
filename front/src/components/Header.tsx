import { Building2 } from "lucide-react";

export function Header() {
  return (
    <header className="w-full border-b border-border bg-card healthcare-shadow">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">
              Hospital SOP Assistant
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Policy-compliant, hospital-specific SOP guidance
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
