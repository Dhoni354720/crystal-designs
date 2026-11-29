import { SITE_CONFIG } from '../config/site';
import { LeadPayload, LeadReceipt } from '../types';

const SUBMISSIONS_STORAGE_KEY = 'crystal_designs_submissions_v1';

export function validateIndianPhone(input: string): boolean {
  const digits = input.replace(/[^0-9]/g, '');
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return false;
}

export function buildWhatsAppUrl(payload: LeadPayload, referenceId: string): string {
  const lines = [
    `Hello Crystal Designs Team,`,
    `Reference: ${referenceId}`,
    `Enquiry Type: ${payload.kind.toUpperCase()}`,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `City: ${payload.city}`,
  ];

  if (payload.propertyType) lines.push(`Property: ${payload.propertyType}`);
  if (payload.carpetAreaSqFt) lines.push(`Area: ${payload.carpetAreaSqFt} sq.ft`);
  if (payload.estimatedRange) lines.push(`Estimated Range: ${payload.estimatedRange}`);
  if (payload.preferredDate) lines.push(`Preferred Date: ${payload.preferredDate}`);
  if (payload.warrantySerial) lines.push(`Warranty Serial: ${payload.warrantySerial}`);
  if (payload.shortlistedTitles && payload.shortlistedTitles.length > 0) {
    lines.push(`Shortlisted References: ${payload.shortlistedTitles.join(', ')}`);
  }
  if (payload.notes) lines.push(`Notes: ${payload.notes}`);

  const message = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${message}`;
}

export function getSavedSubmissions(): LeadReceipt[] {
  try {
    const raw = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function submitLead(payload: LeadPayload): Promise<LeadReceipt> {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const referenceId = `CD-${new Date().getFullYear()}-${randomCode}`;
  const whatsappUrl = buildWhatsAppUrl(payload, referenceId);

  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT as string | undefined;
  const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

  let deliveredViaWebhook = false;

  if (endpoint && endpoint.trim().length > 0) {
    try {
      const response = await fetch(endpoint.trim(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          ...payload,
        }),
      });
      deliveredViaWebhook = response.ok;
    } catch {
      deliveredViaWebhook = false;
    }
  } else if (web3formsKey && web3formsKey.trim().length > 0) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey.trim(),
          subject: `[Crystal Designs] ${payload.kind} — ${payload.name} (${referenceId})`,
          from_name: payload.name,
          ...payload,
        }),
      });
      deliveredViaWebhook = response.ok;
    } catch {
      deliveredViaWebhook = false;
    }
  }

  const receipt: LeadReceipt = {
    referenceId,
    createdAt: new Date().toISOString(),
    deliveredViaWebhook,
    whatsappUrl,
    payload,
  };

  try {
    const existing = getSavedSubmissions();
    localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify([receipt, ...existing].slice(0, 10)));
  } catch {
    // Ignore storage quota issues gracefully
  }

  return receipt;
}
