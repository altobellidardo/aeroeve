export interface EmailDeliveryReceipt {
  sent: boolean;
  mode: "resend" | "preview";
  to: string;
  id?: string;
  error?: string;
  sentAt: string;
}

export async function sendFlightAlertEmail(params: {
  to: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  currentPriceUsd: number;
  targetPriceUsd: number;
  averagePriceUsd: number;
  alertReason: string;
}): Promise<EmailDeliveryReceipt> {
  const sentAt = new Date().toISOString();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || "AeroEve Radar <radar@contact.altobellidardo.dev>";

  const savingsUsd = Math.max(0, params.averagePriceUsd - params.currentPriceUsd);
  const subject = `✈️ Price Drop Alert: ${params.origin} → ${params.destination} now $${params.currentPriceUsd} USD`;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #111827;">
      <div style="border: 1px solid #e5e7eb; border-radius: 14px; padding: 24px; background: #ffffff;">
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: #0284c7;">
          AeroEve · Flight Price Radar
        </p>
        <h1 style="margin: 0 0 12px; font-size: 22px; line-height: 1.3;">
          ${params.origin} → ${params.destination} dropped to $${params.currentPriceUsd} USD
        </h1>
        <p style="margin: 0 0 18px; font-size: 14px; color: #059669; font-weight: 600;">
          ${params.alertReason}
        </p>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280;">Dates</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f3f4f6; text-align: right; font-weight: 600;">
              ${params.departureDate}${params.returnDate ? ` → ${params.returnDate}` : ""}
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280;">Current best fare</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f3f4f6; text-align: right; font-weight: 700; color: #059669;">
              $${params.currentPriceUsd} USD
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #f3f4f6; color: #6b7280;">Your target</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #f3f4f6; text-align: right;">
              $${params.targetPriceUsd} USD
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b7280;">14-day average</td>
            <td style="padding: 8px 0; text-align: right;">
              $${params.averagePriceUsd} USD${savingsUsd > 0 ? ` (save $${savingsUsd})` : ""}
            </td>
          </tr>
        </table>
        <p style="margin: 0; font-size: 13px; color: #4b5563;">
          Open AeroEve to lock this flight, audit your full trip budget, and export your <code>.ics</code> calendar pass.
        </p>
      </div>
    </div>
  `.trim();

  if (!apiKey) {
    return {
      sent: false,
      mode: "preview",
      to: params.to,
      error: "RESEND_API_KEY is not configured in .env (email rendered in preview mode).",
      sentAt,
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject,
        html,
      }),
    });

    const body = (await res.json()) as { id?: string; message?: string };
    if (!res.ok) {
      return {
        sent: false,
        mode: "resend",
        to: params.to,
        error: body.message ?? `Resend API error (${res.status})`,
        sentAt,
      };
    }

    return {
      sent: true,
      mode: "resend",
      to: params.to,
      id: body.id,
      sentAt,
    };
  } catch (error) {
    return {
      sent: false,
      mode: "resend",
      to: params.to,
      error: error instanceof Error ? error.message : "Failed to send email via Resend",
      sentAt,
    };
  }
}
