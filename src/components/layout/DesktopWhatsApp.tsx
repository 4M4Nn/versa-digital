import { WhatsAppIcon } from "@/components/shared/SocialIcons";
import { whatsappUrl } from "@/lib/whatsapp";

export default function DesktopWhatsApp() {
  return (
    <a
      href={whatsappUrl("Hi Versa Digital, I'd like to discuss a project.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Versa Digital on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-0.5 md:flex"
    >
      <WhatsAppIcon className="size-5" /> Chat on WhatsApp
    </a>
  );
}
