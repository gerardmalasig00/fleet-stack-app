import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, isToday, isYesterday, differenceInDays } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateTime(date: Date) {
  if (isToday(date)) {
    return `Today at ${format(date, "HH:mm")}`;
  }

  if (isYesterday(date)) {
    return `Yesterday at ${format(date, "HH:mm")}`;
  }

  const daysDiff = differenceInDays(new Date(), date);

  // Last 7 days → show weekday
  if (daysDiff >= 2 && daysDiff < 7) {
    return `${format(date, "EEEE")} at ${format(date, "HH:mm")}`;
  }

  // Older
  return format(date, "MMM d 'at' HH:mm");
}

export function formatCurrency(
  value: number,
  currency = "USD",
  locale = "en-US"
) {
  const number = Number(value);

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(number);
}
