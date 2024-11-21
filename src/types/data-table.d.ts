import { ColumnDef as BaseColumnDef, ColumnMeta } from "@tanstack/react-table";

export type TableActions =
  | "export"
  | "import"
  | "filter"
  | "search"
  | "add"
  | "pagination"
  | "detail"
  | "edit"
  | "delete"
  | "range-date";

export type FilterDataType = {
  key: string;
  label: string;
  data: { label: string; value: string; id?: string }[];
  withSearch?: boolean;
  searchKey?: string;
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
  title?: string;
  isLoading?: boolean;
  setIsLoading?: (isLoading: boolean) => void;
};

export type ColumnDef<T> = BaseColumnDef<T> & {
  meta?: ColumnMeta<T, unknown> & {
    maxWidth?: string;
    style?: React.CSSProperties;
    className?: string;
  };
};
