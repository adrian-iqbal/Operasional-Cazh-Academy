import { ColumnDef, OnChangeFn, SortingState } from '@tanstack/react-table';
import { Filters } from './api';

export type TableActions =
  | 'export'
  | 'import'
  | 'filter'
  | 'search'
  | 'add'
  | 'pagination'
  | 'edit'
  | 'delete';

export type FilterDataType = {
  key: string;
  label: string;
  data: { label: string; value: string }[];
};

export type DataTableProps<T> = {
  data: T[];
  totalData?: number;
  columns: ColumnDef<T>[];

  ListEmptyComponent?: () => JSX.Element;
  filterData?: FilterDataType[];
  actions?: TableActions[];
  actionsData?: { [key in TableActions]?: (id?: string) => void };
  addLabel?: string;
  isExportLoading?: boolean;
  isLoadingFilterData?: boolean;
  searchPlaceholder?: string;
};
