import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, message } = body

    // Basic server-side validation
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 })
    }

    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    const formSubmitEmail = process.env.FORMSUBMIT_EMAIL
    if (!formSubmitEmail) {
      console.error('FORMSUBMIT_EMAIL env variable is not set.')
      return NextResponse.json({ error: 'Server configuration error.' }, { status: 500 })
    }

    // Call FormSubmit from the server — no CORS issues
    const response = await fetch(`https://formsubmit.co/ajax/${formSubmitEmail}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        _subject: `New Portfolio Message from ${name.trim()}`,
        _captcha: 'false',
        _replyto: email.trim(),
      }),
    })

    if (response.ok) {
      return NextResponse.json({ success: true })
    } else {
      const data = await response.json().catch(() => null)
      console.error('FormSubmit error:', response.status, data)
      return NextResponse.json(
        { error: 'Failed to send message. Please try again.' },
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
