/* eslint-disable import/no-extraneous-dependencies */
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error('RESEND_API_KEY missing');
      return NextResponse.json({ error: 'Email configuration missing' }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const body = await req.json();

    const { service, plan, billingCycle, basePrice, addons, addonsTotal, total, customerDetails } =
      body;

    const { website, location, phone, email, description } = customerDetails;

    // Safe escape
    const safe = (v?: string | number) =>
      String(v ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');

    const formatINR = (num: number) =>
      `₹${Number(num).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;

    const addonRows = addons
      .map(
        (addon: { name: string; price: number }) => `
<tr>
<td style="padding:10px 0;font-size:14px;color:#3D3A36;">
• ${safe(addon.name)}
</td>
<td style="padding:10px 0;text-align:right;font-size:14px;font-weight:600;color:#161616;">
${formatINR(addon.price)}
</td>
</tr>`,
      )
      .join('');

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
</head>
<body style="margin:0;padding:0;background:#F6F4F1;font-family:Arial,Helvetica,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;background:#F6F4F1;">
    <tr>
      <td align="center">

        <table width="700" cellpadding="0" cellspacing="0"
          style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 15px 40px rgba(0,0,0,0.08);">

       

          <tr>
            <td style="padding:16px 24px;background:linear-gradient(135deg,#161616 0%, #C77A0E 100%);
       border-radius:10px;padding:20px;color:#ffffff;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <a href="https://rankkitstudio.com/" style="text-decoration:none;">
                      <img
                        src="https://www.rankkitmedia.com/brand/adexpert-logo-light.png"
                        width="200"
                        height="40"
                        alt="Ad Expert — Visual Ad Agency"
                        style="display:block;border:0;outline:none;text-decoration:none;height:40px;width:auto;max-width:180px;"
                      />
                    </a>
                  </td>
                  <td align="right"
                    style="padding:40px;color:#ffffff;text-align:center;">
                    <h1 style="margin:0;font-size:24px;font-weight:700;">Premium Plan Confirmation</h1>
                    <p style="margin:10px 0 0 0;font-size:14px;opacity:0.85;">Thank you for choosing ${safe(
                      service,
                    )}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:40px;">

              <h2 style="margin:0 0 20px 0;font-size:18px;color:#161616;">Plan Summary</h2>

              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:8px 0;color:#6B655E;font-size:14px;">Plan</td>
                  <td style="padding:8px 0;text-align:right;font-weight:600;color:#161616;">
                    ${safe(plan)}
                  </td>
                </tr>

                <tr>
                  <td style="padding:8px 0;color:#6B655E;font-size:14px;">Billing Cycle</td>
                  <td style="padding:8px 0;text-align:right;font-weight:600;color:#161616;">
                    ${safe(billingCycle)}
                  </td>
                </tr>

                <tr>
                  <td style="padding:8px 0;color:#6B655E;font-size:14px;">Base Price</td>
                  <td style="padding:8px 0;text-align:right;font-weight:700;color:#AF6300;">
                    ${formatINR(basePrice)}
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <tr>
            <td style="padding:0 40px 40px 40px;">
              <table width="100%" cellpadding="0" cellspacing="0"
                style="background:#FAF9F7;border-radius:10px;padding:25px;border:1px solid #E7E2DA;">
                <tr>
                  <td colspan="2" style="font-size:16px;font-weight:700;padding-bottom:15px;">
                    Selected Add-ons
                  </td>
                </tr>

                ${addonRows}

                <tr>
                  <td style="padding-top:15px;border-top:1px solid #E7E2DA;color:#6B655E;">
                    Add-ons Total
                  </td>
                  <td style="padding-top:15px;border-top:1px solid #E7E2DA;text-align:right;font-weight:700;">
                    ${formatINR(addonsTotal)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:0 40px 40px 40px;">
              <table width="100%" cellpadding="0" cellspacing="0"
                style="background:linear-gradient(135deg,#161616 0%, #2E2E2E 50%, #2E2E2E 100%);
       border-radius:10px;padding:20px;color:#ffffff; border-radius:10px">
                <tr>
                  <td style="font-size:16px;font-weight:600;">
                    Total Investment
                  </td>
                  <td style="text-align:right;font-size:20px;font-weight:800;">
                    ${formatINR(total)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:40px;background:#FAF9F7;">
              <h2 style="margin:0 0 20px 0;font-size:18px;color:#161616;">Your Details</h2>

              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:6px 0;color:#6B655E;">Email</td>
                  <td style="padding:6px 0;text-align:right;">${safe(email)}</td>
                </tr>

                <tr>
                  <td style="padding:6px 0;color:#6B655E;">Phone</td>
                  <td style="padding:6px 0;text-align:right;">${safe(phone)}</td>
                </tr>

                <tr>
                  <td style="padding:6px 0;color:#6B655E;">Website</td>
                  <td style="padding:6px 0;text-align:right;">${safe(website)}</td>
                </tr>

                <tr>
                  <td style="padding:6px 0;color:#6B655E;">Location</td>
                  <td style="padding:6px 0;text-align:right;">${safe(location)}</td>
                </tr>

                <tr>
                  <td style="padding:6px 0;color:#6B655E;vertical-align:top;">Description</td>
                  <td style="padding:6px 0;text-align:right;">${safe(description)}</td>
                </tr>
              </table>

            </td>
          </tr>

          <tr>
            <td style="background:#161616;padding:20px;text-align:center;color:#ffffff;font-size:12px;">
              © ${new Date().getFullYear()} Ad Expert — Visual Ad Agency
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
`;

    await resend.emails.send({
      from: 'rankkitmedia@gmail.com',
      to: email,
      bcc: 'leads.rankkit@gmail.com',
      subject: `Plan Confirmation – ${plan} (${billingCycle})`,
      html,
    });

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
