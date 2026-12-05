import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/config";

export function WhatsAppFloat() {
  return (
    <a href={waLink()} aria-label="Falar no WhatsApp" className="wa-pulse fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-amber text-ink transition-transform hover:scale-105">
      <MessageCircle size={26} />
    </a>
  );
}
