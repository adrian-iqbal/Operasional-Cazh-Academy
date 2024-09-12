import { useMemo } from 'react';

import { formatDateGeneral } from '@/lib/helpers/formate-date-general';
import { useCurrentParams } from '@/hooks';

import { getCurrentMonthDate } from '@/lib/helpers/get-current-month-date';

type DateFilterParamsType = {
  startDate: string;
  endDate: string;
  dateForExport: string;
};

export const useCurrentFilterDateParams = (): DateFilterParamsType => {
  const { currentParams } = useCurrentParams();
  const { firstDay, lastDay } = getCurrentMonthDate();
  const startDateParam = currentParams.get('startDate');
  const endDateParam = currentParams.get('endDate');

  const startDate = useMemo(
    () => startDateParam ?? firstDay,
    [startDateParam, firstDay],
  );
  const endDate = useMemo(
    () => endDateParam ?? lastDay,
    [endDateParam, lastDay],
  );
  let dateForExport = formatDateGeneral(new Date().toLocaleDateString(), true);

  if (startDateParam && endDateParam) {
    if (startDateParam !== firstDay || endDateParam !== lastDay) {
      dateForExport = `${formatDateGeneral(
        startDate as string,
      )} - ${formatDateGeneral(endDate as string)}`;
      if (startDateParam === endDateParam) {
        dateForExport = `${formatDateGeneral(startDate as string)}`;
      }
    }
  }

  return { startDate, endDate, dateForExport };
};
