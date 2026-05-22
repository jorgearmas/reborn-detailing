import { Resend } from 'resend'

export default defineEventHandler(async (event) => {
  const { name, email, phone, message } = await readBody(event)

  if (!name || !email || !message) {
    throw createError({ statusCode: 400, message: 'Faltan campos requeridos' })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)

  await resend.emails.send({
    from: 'Reborn Detailing <onboarding@resend.dev>',
    to: 'technology@nurosolutions.com',
    subject: `Nuevo contacto de ${name}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;background:#0d0d0d;color:#f0f0f0;padding:32px;border-radius:8px">
        <h2 style="color:#cc2222;margin-top:0">Nuevo mensaje — Reborn Detailing</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Correo:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${phone || '—'}</p>
        <hr style="border-color:#2a2a2a;margin:16px 0"/>
        <p style="white-space:pre-line">${message}</p>
      </div>
    `,
  })

  return { ok: true }
})
