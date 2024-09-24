import { DataTable } from '@/components/templates';
import { PartnerDataType } from '@/types/partner';
import columns from './columns';

export default function PartnerDataTable({
  data,
  totalData,
}: {
  data: PartnerDataType[];
  totalData?: number;
}) {
  return (
    <DataTable
      actions={['search', 'pagination', 'export']}
      searchPlaceholder="Search Partner..."
      {...{ data, totalData, columns }}
    />
  );
}
