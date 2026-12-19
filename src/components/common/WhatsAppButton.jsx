
import { MessageCircle } from "lucide-react";
import "../../styles/whatsapp.css";

function WhatsAppButton() {
  const phoneNumber = "918754054789";

  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={27} />
    </a>
  );
}

export default WhatsAppButton;
