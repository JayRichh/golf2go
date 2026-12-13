type EmailFormData = {
  contactPerson: string;
  mobilePhone: string;
  email: string;
  companyName?: string;
  eventDate: string;
  eventLocation: string;
  numberOfParticipants?: string;
  numberOfHoles: string;
  numberOfDays?: string;
  additionalRequirements?: string;
  // Where the enquiry came from (shown to the owner, never required).
  foundVia?: string;
  campaign?: string;
  firstPage?: string;
  approxLocation?: string;
};

const SMTP2GO_API_URL = "https://api.smtp2go.com/v3/email/send";
const SENDER_EMAIL = process.env.SMTP_SENDER_EMAIL || "contact@golf2go.nz";
const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT_EMAIL || "golf2go2017@gmail.com";

export const escapeHtml = (v: string) =>
  v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** The owner's booking email. Every form value is HTML-escaped first. */
export function bookingEmailHtml(raw: EmailFormData) {
  const formData = Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [k, v && escapeHtml(v)])
  ) as EmailFormData;

  return `
      <div style="background:#f4f4f4;padding:20px;font-family:Arial,sans-serif;font-size:14px;color:#333;">
        <div style="max-width:600px;margin:0 auto;background:#fff;border:1px solid #ddd;border-radius:6px;overflow:hidden;">
          <div style="background:#004a2f;padding:20px;text-align:center;color:#fff;">
            <h2 style="margin:0;font-size:20px;font-weight:normal;">New Golf 2 Go Booking Request</h2>
          </div>
          <div style="padding:20px;">
            <p style="margin-top:0;margin-bottom:15px;">Submitted on ${new Date().toLocaleString("en-NZ")}</p>
            <h3 style="margin-top:0;margin-bottom:10px;font-size:16px;color:#004a2f;">Contact Information</h3>
            <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
              <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Company:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.companyName || 'N/A'}</td></tr>
              <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Contact Person:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.contactPerson}</td></tr>
              <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Email:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.email}</td></tr>
              <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Mobile:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.mobilePhone}</td></tr>
            </table>
            <h3 style="margin-top:0;margin-bottom:10px;font-size:16px;color:#004a2f;">Event Details</h3>
            <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
              <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Date:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${new Date(formData.eventDate).toLocaleDateString("en-NZ")}</td></tr>
              <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Location:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.eventLocation}</td></tr>
              <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Participants:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.numberOfParticipants || 'Not given'}</td></tr>
              <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Duration:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.numberOfDays || '1'} day(s)</td></tr>
              <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Number of Holes:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.numberOfHoles}</td></tr>
            </table>
            ${formData.additionalRequirements ? `
              <h3 style="margin-top:0;margin-bottom:10px;font-size:16px;color:#004a2f;">Additional Requirements</h3>
              <p style="margin-top:0;">${formData.additionalRequirements}</p>
            ` : ''}
            ${formData.foundVia || formData.firstPage || formData.approxLocation ? `
              <h3 style="margin-top:20px;margin-bottom:10px;font-size:16px;color:#004a2f;">Where this enquiry came from</h3>
              <table style="width:100%;border-collapse:collapse;">
                <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Found the site via:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.foundVia || 'Not known'}</td></tr>
                ${formData.campaign ? `<tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Campaign:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.campaign}</td></tr>` : ''}
                <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">First page seen:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.firstPage || 'Not known'}</td></tr>
                <tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;">Approximate location:</td><td style="padding:8px;border-bottom:1px solid #ddd;">${formData.approxLocation || 'Not known'}</td></tr>
              </table>
              <p style="margin:8px 0 0;font-size:12px;color:#666;">Location is estimated from the sender's internet connection and can be wrong on mobile data.</p>
            ` : ''}
          </div>
        </div>
      </div>
    `;
}

export async function sendEmail(formData: EmailFormData) {
  if (!process.env.NEXT_SMTP_KEY) {
    throw new Error("NEXT_SMTP_KEY environment variable is not set");
  }

  const htmlBody = bookingEmailHtml(formData);

  const payload = {
    api_key: process.env.NEXT_SMTP_KEY,
    sender: SENDER_EMAIL,
    to: [RECIPIENT_EMAIL],
    subject: `New Booking Request from ${formData.companyName || formData.contactPerson}`,
    html_body: htmlBody,
    custom_headers: [
      {
        header: "Reply-To",
        value: formData.email
      }
    ]
  };

  try {
    const response = await fetch(SMTP2GO_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("SMTP2GO API error response:", {
        status: response.status,
        statusText: response.statusText,
        data: responseData
      });
      throw new Error(`Email service error: ${response.status}`);
    }

    if (!(responseData.data?.succeeded > 0)) {
      console.error("SMTP2GO API unsuccessful response:", responseData);
      throw new Error("Email not sent successfully");
    }

    return true;
  } catch (error) {
    console.error("Email service error:", error);
    throw error;
  }
}
