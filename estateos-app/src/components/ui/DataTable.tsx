import type { ReactNode } from 'react';
import { Card } from './Card';

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
}

export function DataTable<T extends { id: string }>({ columns, rows }: { columns: Column<T>[]; rows: T[] }) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-[12.5px]">
          <thead>
            <tr className="border-b border-[#efecf8] bg-[#faf9fe] text-[11px] uppercase tracking-wide text-ink-muted">
              {columns.map((c) => (
                <th key={c.header} className={`px-4 py-3 font-semibold ${c.className ?? ''}`}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-[#f3f1fa] last:border-0 hover:bg-[#fbfaff]">
                {columns.map((c) => (
                  <td key={c.header} className={`px-4 py-3 text-ink-soft ${c.className ?? ''}`}>
                    {c.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
