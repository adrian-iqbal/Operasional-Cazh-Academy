import { forwardRef, JSX } from 'react';
import { TableHeader, TableRow } from './components';
import { TableProps } from './data-table';

const DataTable = <T,>(
  {
    data,
    columns,
    isEnableSorting = false,
    onItemClick,
    ListEmptyComponent,
    isSticky = false,
  }: TableProps<T>,
  ref: React.Ref<HTMLTableElement>,
): JSX.Element => {
  if (data && data.length < 1) {
    return ListEmptyComponent ? (
      <ListEmptyComponent />
    ) : (
      <p>You do not have any data</p>
    );
  }

  return (
    <div className="overflow-x-auto my-4 bg-surface shadow rounded-md border border-border">
      <table className="w-full border-collapse" ref={ref}>
        <thead className="border-b border-border">
          <TableHeader {...{ columns, isEnableSorting, isSticky }} />
        </thead>
        <tbody>
          <TableRow {...{ data, columns, onItemClick, isSticky }} />
        </tbody>
      </table>
    </div>
  );
};

DataTable.displayName = 'DataTable';

export default forwardRef(DataTable) as <T>(
  props: TableProps<T> & { ref?: React.Ref<HTMLTableElement> },
) => JSX.Element;
