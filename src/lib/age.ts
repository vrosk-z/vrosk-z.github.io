import type { Locale } from "../config/site";

export interface ElapsedParts {
  readonly years: number;
  readonly months: number;
  readonly days: number;
}

function daysInMonth(year: number, monthZeroIndexed: number): number {
  return new Date(Date.UTC(year, monthZeroIndexed + 1, 0)).getUTCDate();
}

export function diffCalendarParts(createdIso: string, now: Date): ElapsedParts {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(createdIso);
  if (!match) {
    throw new Error(`Invalid ISO date: ${createdIso}`);
  }
  const startY = Number(match[1]);
  const startM = Number(match[2]) - 1;
  const startD = Number(match[3]);

  const endY = now.getUTCFullYear();
  const endM = now.getUTCMonth();
  const endD = now.getUTCDate();

  const startUtc = Date.UTC(startY, startM, startD);
  const endUtc = Date.UTC(endY, endM, endD);
  if (endUtc <= startUtc) {
    return { years: 0, months: 0, days: 0 };
  }

  let years = endY - startY;
  let months = endM - startM;
  let days = endD - startD;

  if (days < 0) {
    months -= 1;
    const prevMonthYear = endM === 0 ? endY - 1 : endY;
    const prevMonth = endM === 0 ? 11 : endM - 1;
    days += daysInMonth(prevMonthYear, prevMonth);
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

function pluralEn(n: number, singular: string, plural: string): string {
  return `${n} ${n === 1 ? singular : plural}`;
}

function pluralRu(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n) % 100;
  const mod10 = abs % 10;
  if (abs >= 11 && abs <= 19) {
    return `${n} ${many}`;
  }
  if (mod10 === 1) {
    return `${n} ${one}`;
  }
  if (mod10 >= 2 && mod10 <= 4) {
    return `${n} ${few}`;
  }
  return `${n} ${many}`;
}

export function formatSiteAge(createdIso: string, now: Date, locale: Locale): string {
  const { years, months, days } = diffCalendarParts(createdIso, now);
  if (years === 0 && months === 0 && days === 0) {
    return locale === "ru" ? "сегодня" : "today";
  }

  const parts: string[] = [];
  if (locale === "ru") {
    if (years > 0) parts.push(pluralRu(years, "год", "года", "лет"));
    if (months > 0) parts.push(pluralRu(months, "месяц", "месяца", "месяцев"));
    if (days > 0) parts.push(pluralRu(days, "день", "дня", "дней"));
    return `${parts.join(" и ")} назад`;
  }

  if (years > 0) parts.push(pluralEn(years, "year", "years"));
  if (months > 0) parts.push(pluralEn(months, "month", "months"));
  if (days > 0) parts.push(pluralEn(days, "day", "days"));
  return `${parts.join(" and ")} ago`;
}
