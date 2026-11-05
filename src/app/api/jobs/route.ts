import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Официальный публичный API Хабр Карьеры (не требует авторизации)
    const res = await fetch("https://career.habr.com/api/frontend/vacancies?q=frontend&remote=true", {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      cache: 'no-store'
    });

    if (!res.ok) {
      throw new Error(`Ошибка API Хабр Карьеры: ${res.status}`);
    }

    const data = await res.json();

    // Превращаем ответ от Хабр Карьеры в наш формат
    const jobs = data.list.map((item: any) => {
      const salary = item.salary;
      let salaryStr = "Не указана";
      if (salary) {
        salaryStr = `${salary.from ? `от ${salary.from}` : ''} ${salary.to ? `до ${salary.to}` : ''}`.trim();
        // Валюта в API Хабр Карьеры может приходить по-разному, оставим просто число
      }

      return {
        source: "Хабр Карьера",
        text: `
Вакансия: ${item.title}
Компания: ${item.company?.title || 'Не указана'}
Зарплата: ${salaryStr}
Локация: ${item.location?.title || 'Удаленно'}
Ссылка: https://career.habr.com/vacancies/${item.id}
        `.trim(),
        link: `https://career.habr.com/vacancies/${item.id}`
      };
    });

    return NextResponse.json({ jobs });

  } catch (error: any) {
    console.error("Ошибка парсинга:", error.message);
    return NextResponse.json({ error: "Ошибка сбора заказов" }, { status: 500 });
  }
}