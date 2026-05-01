import { Croissant } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-10 border-t border-border bg-background">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="grid place-items-center w-9 h-9 rounded-full bg-secondary text-primary">
            <Croissant className="w-4 h-4" />
          </span>
          <span className="font-display text-lg text-cocoa font-semibold">Tahanang Tamis</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Tahanang Tamis Bakery. Baked with love by Dambie.
        </p>
      </div>
    </footer>
  );
};
