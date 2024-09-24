'use client';

import { jsonExport } from '@/lib/helpers';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';

type Props = {
  dataToExport: string[][];
  membershipId: string;
};

const HeaderActionButton = ({ dataToExport, membershipId }: Props) => {
  const exportData = () => {
    jsonExport(
      dataToExport,
      `Data Membership - Batch ${membershipId} - ${format(
        new Date(),
        `MMMM do yyyy 'at' h:mm:ssa`,
      )}`,
    );
  };

  return (
    <div>
      <div className="flex items-center space-x-4">
        <Button onClick={exportData}>
          <span>Export Data</span>
        </Button>
      </div>
    </div>
  );
};

export default HeaderActionButton;
