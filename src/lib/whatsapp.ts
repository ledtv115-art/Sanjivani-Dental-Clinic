import { CLINIC } from "@/data/clinic";

export function buildWhatsAppUrl(message?: string): string {
  const text = (message ?? CLINIC.defaultWhatsAppMessage).trim();
  return `${CLINIC.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export function buildServiceEnquiryUrl(serviceTitle: string): string {
  const message = `Hello Sanjivani Dental Clinic, I would like to enquire about ${serviceTitle}. Please share the consultation details and available timings.`;
  return buildWhatsAppUrl(message);
}

export interface AppointmentDetails {
  name: string;
  phone: string;
  date: string;
  service: string;
  message?: string;
}

export function buildAppointmentWhatsAppUrl(details: AppointmentDetails): string {
  const lines = [
    "Hello Sanjivani Dental Clinic, I would like to request a dental appointment.",
    "",
    `Patient Name: ${details.name.trim()}`,
    `Phone Number: ${details.phone.trim()}`,
    `Preferred Date: ${details.date.trim() || "Flexible / Earliest available"}`,
    `Service: ${details.service.trim()}`,
  ];

  if (details.message && details.message.trim().length > 0) {
    lines.push(`Message: ${details.message.trim()}`);
  }

  lines.push("", "Please share the available timings. Thank you.");
  return buildWhatsAppUrl(lines.join("\n"));
}
