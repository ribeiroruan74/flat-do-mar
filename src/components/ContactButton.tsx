import { MessageCircle } from "lucide-react";
import { contactHref, hasWhatsApp } from "@/lib/contact";

type Props = {
  /** texto quando o WhatsApp está configurado */
  label: string;
  /** texto alternativo enquanto o contato aponta para o Airbnb */
  fallbackLabel?: string;
  variant?: "primary" | "sea" | "ghost" | "ghost-light";
  className?: string;
  icon?: boolean;
};

export function ContactButton({ label, fallbackLabel = "Consultar no Airbnb", variant = "sea", className = "", icon = true }: Props) {
  return (
    <a
      href={contactHref()}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-${variant} ${className}`}
      data-contact={hasWhatsApp ? "whatsapp" : "airbnb"}
    >
      {icon && <MessageCircle aria-hidden className="size-[1.1rem]" strokeWidth={1.8} />}
      <span>{hasWhatsApp ? label : fallbackLabel}</span>
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}
