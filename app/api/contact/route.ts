import { NextResponse } from "next/server";
import { Resend } from "resend";

const escapeHtml = (value: unknown) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const commercialAutoReplyHtml = ({
  contactName,
  businessName,
  date,
  time,
  address,
}: {
  contactName: string;
  businessName: string;
  date: string;
  time: string;
  address: string;
}) => `
  <div style="font-family: Arial, Helvetica, sans-serif; background-color: #f9fafb; padding: 32px 16px;">
    <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e5e7eb;">
      <div style="background-color: #facc15; padding: 24px 32px;">
        <h1 style="margin: 0; font-size: 20px; color: #111827;">GS Cleaning</h1>
      </div>
      <div style="padding: 32px;">
        <p style="margin: 0 0 16px; font-size: 16px; color: #111827;">Hi ${escapeHtml(
          contactName
        )},</p>
        <p style="margin: 0 0 24px; font-size: 15px; color: #374151; line-height: 1.6;">
          Thanks for requesting a commercial cleaning quote for
          <strong>${escapeHtml(
            businessName
          )}</strong>! We've received your request and our team will follow up within 24 hours with a custom quote.
        </p>
        <table style="width: 100%; border-collapse: collapse; margin: 0 0 24px;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-size: 13px;">Business</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; color: #111827; font-size: 14px; font-weight: 600; text-align: right;">${escapeHtml(
              businessName
            )}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-size: 13px;">Requested Date</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; color: #111827; font-size: 14px; font-weight: 600; text-align: right;">${escapeHtml(
              date
            )}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; color: #6b7280; font-size: 13px;">Requested Time</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; color: #111827; font-size: 14px; font-weight: 600; text-align: right;">${escapeHtml(
              time
            )}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #6b7280; font-size: 13px;">Address</td>
            <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 600; text-align: right;">${escapeHtml(
              address
            )}</td>
          </tr>
        </table>
        <p style="margin: 0 0 24px; font-size: 15px; color: #374151; line-height: 1.6;">
          Need to update any details? Just reply to this email or call/text us at
          <a href="tel:7789287655" style="color: #111827; font-weight: 600;">778-928-7655</a> /
          <a href="tel:6723892871" style="color: #111827; font-weight: 600;">672-389-2871</a>.
        </p>
        <p style="margin: 0; font-size: 15px; color: #111827;">Talk soon,<br /><strong>The GS Cleaning Team</strong></p>
      </div>
      <div style="background: #f9fafb; padding: 16px 32px; text-align: center;">
        <p style="margin: 0; font-size: 12px; color: #9ca3af;">GS Cleaning &middot; gscleaners.org &middot; contact@gscleaners.org &middot; 778-928-7655 / 672-389-2871</p>
      </div>
    </div>
  </div>
`;

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    console.error("Contact route error: RESEND_API_KEY is not set");
    return NextResponse.json({ success: false }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const data = await request.json();

  const {
    isCommercial,
    fullName,
    contactName,
    businessName,
    phoneNumber,
    address,
    email,
    houseSize,
    date,
    time,
    package: packageName,
    cleaningType,
  } = data;

  try {
    const { error } = await resend.emails.send({
      from: "bookings@gscleaners.org",
      to: "contact@gscleaners.org",
      replyTo: email || undefined,
      subject: `New Booking Request from ${fullName}`,
      html: `
        <meta charset="utf-8" />
        <h2>New Cleaning Booking Request</h2>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phoneNumber)}</p>
        <p><strong>Address:</strong> ${escapeHtml(address)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email) || "Not provided"}</p>
        <p><strong>House/Business Size:</strong> ${escapeHtml(houseSize)}</p>
        <p><strong>Date:</strong> ${escapeHtml(date)}</p>
        <p><strong>Time:</strong> ${escapeHtml(time)}</p>
        <p><strong>Package/Type:</strong> ${escapeHtml(packageName)}</p>
        <p><strong>Cleaning Type/Notes:</strong> ${escapeHtml(cleaningType)}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ success: false }, { status: 502 });
    }

    if (email) {
      const autoReplyHtml = isCommercial
        ? commercialAutoReplyHtml({
            contactName: contactName || fullName,
            businessName: businessName || "your business",
            date,
            time,
            address,
          })
        : `
          <meta charset="utf-8" />
          <p>Hi ${escapeHtml(fullName)},</p>
          <p>Thanks for reaching out to GS Cleaning! We've received your request and we'll get back to you soon with a personalized quote.</p>
          <p><strong>Here's what you sent us:</strong></p>
          <ul>
            <li><strong>Date:</strong> ${escapeHtml(date)}</li>
            <li><strong>Time:</strong> ${escapeHtml(time)}</li>
            <li><strong>Address:</strong> ${escapeHtml(address)}</li>
          </ul>
          <p>If anything above needs to change, just reply to this email or call/text us at 778-928-7655 / 672-389-2871.</p>
          <p>Talk soon,<br />The GS Cleaning Team</p>
        `;

      const { error: autoReplyError } = await resend.emails.send({
        from: "bookings@gscleaners.org",
        to: email,
        subject: isCommercial
          ? "We've got your commercial quote request - GS Cleaning"
          : "We've got your request - GS Cleaning",
        html: autoReplyHtml,
      });

      if (autoReplyError) {
        console.error("Resend auto-reply error:", autoReplyError);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
