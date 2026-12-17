/* eslint-disable import/no-extraneous-dependencies */
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// eslint-disable-next-line import/prefer-default-export
export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    // If env is missing, fail gracefully (prevents build-time crash)
    if (!apiKey) {
      // eslint-disable-next-line no-console
      console.error('RESEND_API_KEY is missing on the server.');
      return NextResponse.json({ error: 'Server email configuration missing' }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const { name, email, phone, message } = await req.json();

    // basic hardening (optional but recommended)
    const safe = (v?: string) =>
      String(v ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');

    const safeName = safe(name);
    const safeEmail = safe(email);
    const safePhone = safe(phone);
    const safeMessage = safe(message || '—');

    const token = Math.random().toString(36).slice(2, 6).toUpperCase();

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Thanks for contacting Ad Expert</title>
</head>
<body style="margin:0;padding:0;background:#F6F4F1;">
  <!-- Preheader (hidden) -->
  <div style="display:none;overflow:hidden;line-height:1px;opacity:0;max-height:0;max-width:0;">
    We’ve received your request at Ad Expert. Our team will reply within 24 hours.
  </div>

  <!-- Outer wrapper -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F6F4F1;padding:24px 12px;">
    <tr>
      <td align="center">

        <!-- Container -->
        <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="width:640px;max-width:100%;background:#ffffff;border-radius:12px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="padding:16px 24px;background:#ffffff;border-bottom:3px solid #E59A27;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <a href="https://rankkitstudio.com/" style="text-decoration:none;">
                      <img
                        src="https://www.rankkitmedia.com/brand/adexpert-logo.png"
                        width="200"
                        height="40"
                        alt="Ad Expert — Visual Ad Agency"
                        style="display:block;border:0;outline:none;text-decoration:none;height:40px;width:auto;max-width:180px;"
                      />
                    </a>
                  </td>
                  <td align="right" style="font-family:Arial,Helvetica,sans-serif;color:rgba(0, 0, 0, 1);font-size:12px;line-height:1.4;">
                    Photo Studio • Video Studio • Podcast Setup
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero -->
          <tr>
            <td style="padding:28px 28px 12px 28px;">
              <h1 style="margin:0 0 10px 0;font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:1.3;color:#161616;">
                Thanks, ${safeName}! 👋
              </h1>
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:#3D3A36;">
                We’ve received your enquiry at <b>Ad Expert</b>. Our team will get back to you within <b>24 hours</b>
                with availability, timelines, and pricing.
              </p>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="height:1px;background:#F4F2EE;line-height:1px;font-size:0;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Details Panel -->
          <tr>
            <td style="padding:16px 28px 8px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #ececec;border-radius:10px;">
                <tr>
                  <td style="padding:14px 16px;font-family:Arial,Helvetica,sans-serif;color:#161616;font-size:14px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:6px 0;"><b>Name:</b> <span style="color:#3D3A36;">${safeName}</span></td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0;"><b>Phone:</b> <span style="color:#3D3A36;">${safePhone}</span></td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0;"><b>Email:</b> <span style="color:#3D3A36;">${safeEmail}</span></td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0;vertical-align:top;">
                          <b>Message:</b>
                          <div style="margin-top:6px;color:#3D3A36;white-space:pre-line;">
                            ${safeMessage}
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:10px 0 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#6B655E;">
                If anything looks incorrect, simply reply to this email and we’ll update it.
              </p>
            </td>
          </tr>

          <!-- Highlights -->
          <tr>
            <td style="padding:8px 20px 0 20px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="33.33%" style="padding:12px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #F2F0EC;border-radius:10px;">
                      <tr>
                        <td style="padding:14px 12px;font-family:Arial,Helvetica,sans-serif;">
                          <div style="font-size:20px;line-height:1;">📸</div>
                          <div style="margin-top:8px;font-size:13px;line-height:1.5;color:#161616;"><b>Premium Sets</b></div>
                          <div style="margin-top:4px;font-size:12px;line-height:1.6;color:#57524C;">
                            Multiple aesthetics for product shoots, personal brands, and campaigns.
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>

                  <td width="33.33%" style="padding:12px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #F2F0EC;border-radius:10px;">
                      <tr>
                        <td style="padding:14px 12px;font-family:Arial,Helvetica,sans-serif;">
                          <div style="font-size:20px;line-height:1;">🎙️</div>
                          <div style="margin-top:8px;font-size:13px;line-height:1.5;color:#161616;"><b>Podcast Ready</b></div>
                          <div style="margin-top:4px;font-size:12px;line-height:1.6;color:#57524C;">
                            Clean audio setup, lighting, and framing—built for creators.
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>

                  <td width="33.33%" style="padding:12px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #F2F0EC;border-radius:10px;">
                      <tr>
                        <td style="padding:14px 12px;font-family:Arial,Helvetica,sans-serif;">
                          <div style="font-size:20px;line-height:1;">⚡</div>
                          <div style="margin-top:8px;font-size:13px;line-height:1.5;color:#161616;"><b>Fast Turnaround</b></div>
                          <div style="margin-top:4px;font-size:12px;line-height:1.6;color:#57524C;">
                            Smooth booking, on-time support, and production-ready workflow.
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Primary CTA -->
          <tr>
            <td align="center" style="padding:18px 28px 8px 28px;">
              <a href="https://rankkitstudio.com/"
                 style="display:inline-block;background:rgb(22,22,22);color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:8px;font-weight:bold;font-family:Arial,Helvetica,sans-serif;">
                Explore the Studio
              </a>
            </td>
          </tr>

          <!-- Secondary CTA -->
          <tr>
            <td align="center" style="padding:0 28px 8px 28px;">
              <p style="display:inline-block;color:rgb(22,22,22);font-family:Arial,Helvetica,sans-serif;font-size:13px;margin:0;">
                Quick help: Call/WhatsApp → +91 90904 34376
              </p>
            </td>
          </tr>

          <!-- Footer divider -->
          <tr>
            <td>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="height:1px;background:#F4F2EE;line-height:1px;font-size:0;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:16px 24px 24px 24px;text-align:center;">
              <p style="margin:0 0 8px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#6B655E;">
                © ${new Date().getFullYear()} Ad Expert •
                <a href="https://rankkitmedia.com/" style="color:rgb(22,22,22);text-decoration:none;">rankkitstudio.com</a> •
                <a href="tel:+919090434376" style="color:rgb(22,22,22);text-decoration:none;">+91 90904 34376</a>
              </p>

              <div style="margin-top:10px;">
                <a href="https://www.instagram.com/the_adexpert/" style="display:inline-block;margin:0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:rgb(22,22,22);text-decoration:none;">Instagram</a>
                <a href="https://in.linkedin.com/company/theadexpert" style="display:inline-block;margin:0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:rgb(22,22,22);text-decoration:none;">LinkedIn</a>
              </div>
            </td>
          </tr>
        </table>
        <!-- /Container -->

      </td>
    </tr>
  </table>
</body>
</html>`;

    await resend.emails.send({
      from: 'connect@rankkit.in',
      bcc: 'leads.rankkit@gmail.com',
      to: email,
      subject: `${safeName} - Thanks for contacting Ad Expert · ${token}`,
      html,
    });

    // OPTIONAL: Send internal notification email to your team (recommended)
    // await resend.emails.send({
    //   from: 'connect@rankkit.in',
    //   to: 'leads.rankkit@gmail.com',
    //   subject: `New Studio Lead · ${safeName} · ${token}`,
    //   html: `
    //     <p><b>Name:</b> ${safeName}</p>
    //     <p><b>Email:</b> ${safeEmail}</p>
    //     <p><b>Phone:</b> ${safePhone}</p>
    //     <p><b>Message:</b><br/>${safeMessage}</p>
    //   `,
    // });

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
