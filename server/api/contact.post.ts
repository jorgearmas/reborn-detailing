import { Resend } from 'resend'

const escapeHtml = (value: unknown) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

export default defineEventHandler(async (event) => {
  const { name, email, phone, message } = await readBody(event)

  if (!name || !email || !message) {
    throw createError({ statusCode: 400, message: 'Faltan campos requeridos' })
  }

  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    phone: escapeHtml(phone) || '—',
    message: escapeHtml(message),
  }

  const resend = new Resend(process.env.RESEND_API_KEY)

  const { error } = await resend.emails.send({
    from: 'Reborn Detailing <onboarding@resend.dev>',
    to: 'technology@nurosolutions.com',
    // El asunto es texto plano: se quitan saltos de línea para evitar abusos del header
    subject: `Nuevo contacto de ${String(name).replace(/[\r\n]+/g, ' ').slice(0, 100)}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;background:#0d0d0d;color:#f0f0f0;padding:32px;border-radius:8px">
        <h2 style="color:#cc2222;margin-top:0">Nuevo mensaje — Reborn Detailing</h2>
        <p><strong>Nombre:</strong> ${safe.name}</p>
        <p><strong>Correo:</strong> ${safe.email}</p>
        <p><strong>Teléfono:</strong> ${safe.phone}</p>
        <hr style="border-color:#2a2a2a;margin:16px 0"/>
        <p style="white-space:pre-line">${safe.message}</p>
      </div>
    `,
  })

  if (error) {
    console.error('[contact] Resend error:', error)
    throw createError({ statusCode: 502, message: 'No se pudo enviar el mensaje' })
  }

  return { ok: true }
})
