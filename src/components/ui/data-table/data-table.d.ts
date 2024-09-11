import { JSX } from 'react';

export type ColumnType<T> = {
  accessorKey?: keyof T;
  header: string;
  width?: number;
  cell?: (item: T) => void;
  isDate?: boolean;
  isDateTime?: boolean;
  isEnableSorting?: true;
  sortKey?: string;
};

export type TableProps<T> = {
  data: T[];
  columns: ColumnType<T>[];
  isEnableSorting?: boolean;
  isSticky?: boolean;
  tab?: string;
  onItemClick?: (data: T) => void;
  ListEmptyComponent?: () => JSX.Element;
};

export type TableHeaderProps<T> = {
  columns: ColumnType<T>[];
  isEnableSorting?: boolean;
  isSticky?: boolean;
};

export type TableRowProps<T> = {
  data: T[];
  columns: ColumnType<T>[];
  onItemClick?: (data: T) => void;
  isSticky?: boolean;
};

export type TableRowCellProps<T> = {
  item: T;
  column: ColumnType<T>;
  isSticky?: boolean;
};
