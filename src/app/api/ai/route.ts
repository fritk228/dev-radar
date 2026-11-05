import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { randomUUID } from 'crypto';

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

export const dynamic = 'force-dynamic';

async function getAccessToken() {
  if (!process.env.GIGACHAT_AUTH_KEY) {
    throw new Error("Ключ GIGACHAT_AUTH_KEY не найден в .env.local");
  }

  const response = await fetch('https://ngw.devices.sberbank.ru:9443/api/v2/oauth', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Accept': 'application/json',
      'RqUID': randomUUID(),
      'Authorization': `Basic ${process.env.GIGACHAT_AUTH_KEY}`,
    },
    body: 'scope=GIGACHAT_API_PERS',
  });

  if (!response.ok) {
    throw new Error(`Ошибка при получении токена: ${response.status}`);
  }

  const data = await response.json();
  return data.access_token;
}

export async function POST(req: Request) {
  try {
    const { jobText, skills } = await req.json();
    
    if (!jobText) return NextResponse.json({ error: 'Нет текста вакансии' }, { status: 400 });

    const accessToken = await getAccessToken();
    
    if (!accessToken) {
      throw new Error("Не удалось получить Access Token (пустой ответ от Сбера)");
    }

    const openai = new OpenAI({ apiKey: accessToken, baseURL: "https://api.giga.chat/v1" });

    const response = await openai.chat.completions.create({
      model: "GigaChat-2-Max", 
      messages: [
        { role: "system", content: `Ты — опытный IT-специалист. Напиши короткое, цепляющее сопроводительное письмо (отклик) на вакансию. 
        Твои навыки: ${skills || 'Next.js, React, TypeScript, интеграция ИИ'}.
        Пиши без воды. Сразу к делу. Покажи, что ты прочитал вакансию и подходишь под требования. Максимум 4-5 предложений.` },
        { role: "user", content: `Текст вакансии:\n${jobText}` }
      ],
    });

    return NextResponse.json({ result: response.choices[0].message.content });
  } catch (error: any) {
    console.error("🔥 Ошибка ИИ:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}