import { formatDateSeparator } from '@/lib/helpers/format-date-separator';

export type DateOfMonth = {
  firstDay: string;
  lastDay: string;
};

export const getCurrentMonthDate = (): DateOfMonth => {
  const date = new Date();
  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

  return {
    firstDay: formatDateSeparator({
      param: firstDay,
      separator: '-',
      reverse: true,
    }),
    lastDay: formatDateSeparator({
      param: lastDay,
      separator: '-',
      reverse: true,
    }),
  };
};
