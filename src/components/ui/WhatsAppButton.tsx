import { company } from "@/lib/data";

export default function WhatsAppButton() {
  return (
    <a
      href={`${company.whatsapp}?text=${encodeURIComponent("Hi B and Beyond, I'd like to discuss a project.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="wa-float"
      style={{
        position: "fixed",
        right: 20,
        bottom: 20,
        zIndex: 9999,
        display: "grid",
        placeItems: "center",
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "#25d366",
        boxShadow: "0 8px 24px rgba(0,0,0,.35)",
      }}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" width="30" height="30" fill="#fff">
        <path d="M16.04 3C9.4 3 4 8.38 4 15.01c0 2.12.55 4.19 1.6 6.01L4 29l8.17-1.57a12.03 12.03 0 0 0 3.87.64C22.68 28.07 28 22.69 28 16.06 28 9.38 22.68 3 16.04 3Zm0 22.04c-1.2 0-2.38-.2-3.5-.6l-.5-.18-4.85.93.96-4.7-.2-.5a9.9 9.9 0 0 1-1.5-5.2c0-5.46 4.46-9.9 9.95-9.9 5.5 0 9.96 4.44 9.96 9.9 0 5.5-4.46 10.25-9.96 10.25h.64Zm5.5-7.4c-.3-.15-1.8-.9-2.08-1-.28-.1-.48-.15-.68.15-.2.3-.78 1-.96 1.2-.18.2-.35.22-.65.07-.3-.15-1.28-.47-2.44-1.5-.9-.8-1.5-1.8-1.68-2.1-.18-.3-.02-.47.13-.62.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.25-.58-.5-.5-.68-.5h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.1 3.2 5.1 4.5.72.3 1.28.5 1.7.63.72.23 1.37.2 1.88.12.58-.08 1.8-.74 2.05-1.45.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
      </svg>
    </a>
  );
}
