import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import ExcelJS from 'exceljs';

const resend = new Resend(process.env.RESEND_API_KEY!);

export default async function POST(req: Request) {
  try {
    const payload = await req.json();

    const { service, plan, billingCycle, basePrice, addons, addonsTotal, total, customerDetails } =
      payload;

    // ✅ Create Excel Workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Quotation');

    worksheet.columns = [
      { header: 'Field', key: 'field', width: 25 },
      { header: 'Value', key: 'value', width: 40 },
    ];

    worksheet.addRows([
      { field: 'Service', value: service },
      { field: 'Plan', value: plan },
      { field: 'Billing Cycle', value: billingCycle },
      { field: 'Base Price', value: basePrice },
      { field: 'Addons Total', value: addonsTotal },
      { field: 'Grand Total', value: total },
    ]);

    worksheet.addRow({});
    worksheet.addRow({ field: 'Customer Name', value: customerDetails.name });
    worksheet.addRow({ field: 'Email', value: customerDetails.email });
    worksheet.addRow({ field: 'Phone', value: customerDetails.phone });

    worksheet.addRow({});
    worksheet.addRow({ field: 'Selected Addons', value: '' });

    addons.forEach((addon: any) => {
      worksheet.addRow({
        field: addon.name,
        value: addon.price,
      });
    });

    // ✅ Convert to buffer
    const buffer = await workbook.xlsx.writeBuffer();

    // ✅ Send Email with attachment
    await resend.emails.send({
      from: 'rankkitmedia@gmail.com',
      to: ['rankkitmedia@gmail.com'],
      subject: `New Quotation - ${plan}`,
      html: `<p>New quotation received.</p>`,
      attachments: [
        {
          filename: 'quotation.xlsx',
          content: Buffer.from(buffer).toString('base64'),
        },
      ],
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
