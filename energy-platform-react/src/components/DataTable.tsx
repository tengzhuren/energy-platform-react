import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';

interface DataTableProps<T extends object> {
  columns: ColumnsType<T>;
  data: T[];
}

export function DataTable<T extends object>({ columns, data }: DataTableProps<T>) {
  return <Table className="data-table" columns={columns} dataSource={data} pagination={false} rowKey={(record) => JSON.stringify(record)} />;
}
