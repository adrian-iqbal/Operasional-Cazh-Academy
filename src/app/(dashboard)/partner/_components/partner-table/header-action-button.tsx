'use client';

import { useState } from 'react';

import { jsonExport } from '@/lib/helpers/json-export';
import { Button } from '@/components/ui/button';
import { DownloadIcon } from '@/components/icons/cazh-icon';

import { useCurrentFilterDateParams } from '@/hooks/use-current-filter-date-params';
import useFormattedData from '../../_hooks/use-formatted-data';
import { PartnerDataType } from '../../partner';

type PropsType = {
  data: PartnerDataType[] | undefined;
};

const HeaderActionButton = ({ data }: PropsType) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { dateForExport } = useCurrentFilterDateParams();

  const getData = useFormattedData(setIsLoading);

  const exportData = async () => {
    const data = await getData();
    jsonExport(data, `Partner Data - ${dateForExport}`);
  };

  return (
    <div>
      <div className="flex items-center space-x-4">
        {!!data?.length && (
          <Button variant="secondary" onClick={exportData} {...{ isLoading }}>
            <span>Export</span>
            <DownloadIcon className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default HeaderActionButton;
