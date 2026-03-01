import { type NextRequest, NextResponse } from "next/server"

// Проверка домена
function isDomainAllowed(request: NextRequest) {
  const hostname = request.headers.get("host") || ""
  const allowedDomains = ["render.com", "vercel.app", "localhost"]
  return allowedDomains.some((domain) => hostname.includes(domain))
}

export async function POST(request: NextRequest) {
  if (!isDomainAllowed(request)) {
    return NextResponse.json({ error: "Domain not allowed" }, { status: 403 })
  }

  try {
    const { action, data } = await request.json()

    switch (action) {
      case "send_message":
        // Здесь можно добавить логику сохранения сообщений в базу данных
        return NextResponse.json({ success: true, message: "Message sent" })

      case "get_messages":
        // Здесь можно добавить логику получения сообщений из базы данных
        return NextResponse.json({ messages: [] })

      case "join_chat":
        // Логика присоединения к чату
        return NextResponse.json({ success: true })

      default:
        return NextResponse.json({ error: "Unknown action" }, { status: 400 })
    }
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  if (!isDomainAllowed(request)) {
    return NextResponse.json({ error: "Domain not allowed" }, { status: 403 })
  }

  return NextResponse.json({
    status: "Actogram API is running",
    allowedDomains: ["render.com", "vercel.app"],
  })
}
