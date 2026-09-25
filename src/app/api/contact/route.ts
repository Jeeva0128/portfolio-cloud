import { NextRequest, NextResponse } from 'next/server'

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
const ACCESS_KEY = process.env.WEB3FORMS_ACCESS_KEY || '11a6b24e-98d6-46eb-9128-0735bc60ee8a'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, message } = body

    // Server-side validation
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 })
    }

    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    const response = await fetch(WEB3FORMS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        subject: `New Portfolio Message from ${name.trim()}`,
        replyto: email.trim(),
        from_name: 'Portfolio Contact Form',
        botcheck: '',
      }),
    })

    const data = await response.json().catch(() => null)

    if (response.ok && data?.success) {
      return NextResponse.json({ success: true })
    } else {
      console.error('Web3Forms error:', response.status, data)
      return NextResponse.json(
        { error: data?.message || 'Failed to send message.' },
        { status: response.status }
      )
    }
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { error: 'Internal server error.' },
      { status: 500 }
    )
  }
}
