import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q") || "frontend";

    const res = await fetch(`https://career.habr.com/api/frontend/vacancies?q=${encodeURIComponent(query)}&remote=true`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      cache: 'no-store'
    });

    if (!res.ok) throw new Error(`Ошибка API Хабр Карьеры: ${res.status}`);

    const data = await res.json();

    const jobs = data.list.map((item: any) => {
      const salary = item.salary;
      let salaryStr = "Не указана";
      if (salary) {
        salaryStr = `${salary.from ? `от ${salary.from}` : ''} ${salary.to ? `до ${salary.to}` : ''}`.trim();
      }

      // Вытаскиваем теги (навыки) и краткое описание
      const skills = item.skills ? item.skills.map((s: any) => s.title).join(', ') : 'Не указаны';
      const snippetReq = item.snippet?.requirement ? item.snippet.requirement.replace(/<[^>]+>/g, '') : '';

      return {
        source: "Хабр Карьера",
        title: item.title,
        company: item.company?.title || 'Не указана',
        salary: salaryStr,
        location: item.location?.title || 'Удаленно',
        skills: skills,
        snippet: snippetReq,
        text: `
Вакансия: ${item.title}
Компания: ${item.company?.title || 'Не указана'}
Зарплата: ${salaryStr}
Локация: ${item.location?.title || 'Удаленно'}
Требования: ${skills}
Описание: ${snippetReq || 'Откройте вакансию для подробностей'}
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