import { Resend } from 'resend'

/**
 * Singleton Resend client for sending transactional emails.
 */
export const resend = new Resend(process.env.RESEND_API_KEY!)

export const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? 'noreply@eleannapitsikaki.de'
export const CONTACT_TO_EMAIL =
  process.env.RESEND_CONTACT_TO_EMAIL ?? 'contact@eleannapitsikaki.de'

/**
 * Sends a contact inquiry email to the artist.
 */
export async function sendContactEmail(data: {
  name: string
  email: string
  subject: string
  message: string
}) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo: data.email,
    subject: `[Website Contact] ${data.subject} — ${data.name}`,
    html: `
      <h2>New Contact Inquiry</h2>
      <p><strong>From:</strong> ${data.name} (${data.email})</p>
      <p><strong>Subject:</strong> ${data.subject}</p>
      <hr />
      <p>${data.message.replace(/\n/g, '<br />')}</p>
    `,
  })
}

/**
 * Sends an order confirmation email to the customer.
 */
export async function sendOrderConfirmationEmail(data: {
  to: string
  customerName: string | null
  productName: string
  amountFormatted: string
}) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to: data.to,
    subject: `Order Confirmed — ${data.productName}`,
    html: `
      <h2>Thank you for your order!</h2>
      ${data.customerName ? `<p>Dear ${data.customerName},</p>` : ''}
      <p>Your order for <strong>${data.productName}</strong> (${data.amountFormatted}) has been confirmed.</p>
      <p>Thank you for supporting Eleanna Pitsikaki's music.</p>
      <p>— Eleanna</p>
    `,
  })
}

/**
 * Sends a digital download link email to the customer.
 */
export async function sendDigitalDownloadEmail(data: {
  to: string
  customerName: string | null
  productName: string
  bandcampUrl: string
}) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to: data.to,
    subject: `Your download — ${data.productName}`,
    html: `
      <h2>Your Download Is Ready</h2>
      ${data.customerName ? `<p>Dear ${data.customerName},</p>` : ''}
      <p>Thank you for purchasing <strong>${data.productName}</strong>.</p>
      <p>You can access your purchase here: <a href="${data.bandcampUrl}">${data.bandcampUrl}</a></p>
      <p>Thank you for supporting Eleanna Pitsikaki's music.</p>
      <p>— Eleanna</p>
    `,
  })
}
