import { formatDate } from "@quartz-community/utils/date";
import { getDate } from "@quartz-community/utils/sort";

interface Props {
  date: Date;
  locale?: string;
  timeZone?: string;
}

export { getDate };

export function DateComponent({ date, locale, timeZone }: Props) {
  const displayedDate =
    timeZone === undefined
      ? formatDate(date, locale)
      : date.toLocaleDateString(locale, {
          year: "numeric",
          month: "short",
          day: "2-digit",
          timeZone,
        });

  return <time datetime={date.toISOString()}>{displayedDate}</time>;
}
