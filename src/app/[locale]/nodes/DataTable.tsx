'use client';

import { useQuery } from '@tanstack/react-query';
import {
  flexRender,
  getCoreRowModel,
  type PaginationState,
  type Table as TableType,
  useReactTable,
} from '@tanstack/react-table';
import { useMediaQuery } from '@uidotdev/usehooks';
import { type ReactNode, useEffect, useState } from 'react';

import { Button } from '~/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '~/components/ui/table';
import { cn } from '~/lib/utils';
import { getGraphNodes } from '~/services/explorer/fetcher';
import { dayjs, formatWithDecimal, localeNumberString } from '~/utils/util';

import { columns, type Node } from './columns';
// import Filter, { type FilterParams } from './Filter';
import NextIcon from './next.svg';
import NoDataIcon from './NoData.svg';
import PreIcon from './pre.svg';
// import Search from './Search';

const PAGE_SIZE = 15;

const Pagination = ({ table, className }: { table: TableType<Node>; className?: string }): ReactNode => {
  if (table.getPageCount() < 1) return null;

  return (
    <div className={cn('flex items-center justify-end space-x-2 gap-6', className)}>
      <div className="flex items-center border border-t-[1px] border-l-[1px] border-r-[2px] border-b-[2px] border-foreground">
        <Button
          className={cn(
            'hover:bg-hover border rounded-none w-8 h-8 p-0 flex items-center justify-center disabled:border-foreground',
          )}
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.previousPage()}
          variant="ghost"
        >
          <PreIcon />
        </Button>
        {new Array(table.getPageCount()).fill(0).map((_, index) => (
          <Button
            className={cn(
              'hover:bg-hover border rounded-none w-8 h-8 p-0 flex items-center justify-center',
              table.getState().pagination.pageIndex === index && 'bg-primary',
            )}
            key={index}
            onClick={() => table.setPageIndex(index)}
            variant="ghost"
          >
            {index + 1}
          </Button>
        ))}
        <Button
          className={cn(
            'hover:bg-hover border rounded-none w-8 h-8 p-0 flex items-center justify-center disabled:border-foreground',
          )}
          disabled={!table.getCanNextPage()}
          onClick={() => table.nextPage()}
          variant="ghost"
        >
          <NextIcon />
        </Button>
      </div>
    </div>
  );
};

export default function DataTable() {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: PAGE_SIZE,
  });
  const [nodeList, setNodeList] = useState<Node[]>([]);
  const [rowCount, setRowCount] = useState(0);
  // const [filter, setFilter] = useState<FilterParams>({
  //   time: { from: dayjs().subtract(1, 'M').toDate(), to: new Date() },
  // });

  const { data, isSuccess } = useQuery({
    queryKey: ['graph-nodes', pagination.pageIndex, pagination.pageSize],
    queryFn: () => getGraphNodes({ page: pagination.pageIndex + 1, pageSize: pagination.pageSize }),
    refetchInterval: 1000 * 60 * 5,
  });

  useEffect(() => {
    if (isSuccess && data.data && data.data.length > 0) {
      const list = data.data.map(({ attributes }) => {
        return {
          nodeName: attributes.nodeName,
          autoAcceptMinCkbFundingAmount: localeNumberString(
            formatWithDecimal(attributes.autoAcceptMinCkbFundingAmount, 8),
          ),
          totalCapacity: localeNumberString(formatWithDecimal(attributes.totalCapacity, 8)),
          openChannelsCount: attributes.openChannelsCount,
          times: {
            firstSeen: dayjs.unix(Number(attributes.createdTimestamp) / 1000).format('YYYY-MM-DD'),
            lastUpdate: dayjs.unix(Number(attributes.lastUpdatedTimestamp) / 1000).format('YYYY-MM-DD'),
          },
          nodeId: attributes.nodeId,
          addresses: attributes.addresses,
        };
      });

      setRowCount(data.meta?.totalCount ?? 0);

      setNodeList(list);
    }
  }, [isSuccess, data]);

  const isScreenLarge = useMediaQuery('only screen and (min-width : 1600px)');

  const table = useReactTable({
    data: nodeList,
    rowCount,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    onPaginationChange: setPagination,
    meta: {
      isScreenLarge,
    },
    state: {
      pagination,
    },
  });

  // const handleChange = (params: FilterParams) => {
  //   setPagination({
  //     pageIndex: 0,
  //     pageSize: PAGE_SIZE,
  //   });
  //   setFilter(params);
  // };

  return (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-[20px] font-bold mb-3">CKB Fiber Graph Nodes</h1>
        {/* <div className="flex gap-4">
          <Search
            onChange={(v) => {
              setPagination({
                pageIndex: 0,
                pageSize: PAGE_SIZE,
              });
              setFilter({ ...v, time: { from: dayjs().subtract(1, 'M').toDate(), to: new Date() } });
            }}
          />
          <Filter onChange={handleChange} />
        </div> */}
      </div>

      <div className="block home-mobile:hidden">
        {table.getRowModel().rows?.length ? (
          table.getRowModel().rows.map((row) => (
            <div className="bg-[#fff] rounded-[8px] p-3 mt-2" key={row.id}>
              {row
                .getVisibleCells()
                .slice(0, 1)
                .map((cell) => (
                  <div className="mb-4 last:mb-0" key={cell.id}>
                    <p className="text-secondary text-[13px]">Time</p>
                    <div className="mt-1">{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                  </div>
                ))}
              <div className="flex gap-3">
                {row
                  .getVisibleCells()
                  .slice(1, 3)
                  .map((cell, index) => (
                    <div className="mb-4 last:mb-0" key={cell.id}>
                      <p className="text-secondary text-[13px]">{['From', 'To'][index]}</p>
                      <div className="mt-1">{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                    </div>
                  ))}
              </div>
              {row
                .getVisibleCells()
                .slice(3)
                .map((cell, index) => (
                  <div className="mb-4 last:mb-0" key={cell.id}>
                    <p className="text-secondary text-[13px]">{['Amount', 'Volume'][index]}</p>
                    <div className="mt-1">{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                  </div>
                ))}
            </div>
          ))
        ) : (
          <div className="h-[610px] py-[100px] flex flex-col items-center col-span-full">
            <NoDataIcon />
            <p className="text-gray-400">No Data</p>
          </div>
        )}
      </div>

      <Table className="hidden home-mobile:table border-t-[1px] border-l-[1px] border-r-[4px] border-b-[4px] border-foreground rounded-[4px]">
        <TableHeader className="[&_tr]:border-none bg-white border-b border-[1px] border-foreground">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead
                    className="py-4 text-[14px] px-4 [&>*]:px-1 2xl:[&>*]:px-2 text-foreground font-bold"
                    key={header.id}
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody className="[&_tr]:border-none">
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                className="border-0 odd:bg-[#F9FCFA] even:bg-white"
                data-state={row.getIsSelected() && 'selected'}
                key={row.id}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell className="p-4 [&>*]:px-1 2xl:[&>*]:px-2 text-[14px]" key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell className="h-24 text-center" colSpan={columns.length}>
                <div className="h-[610px] py-[100px] flex flex-col items-center">
                  <NoDataIcon />
                  <p>No Data</p>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <div className="flex justify-center mt-3">
        <Pagination table={table} />
      </div>
    </div>
  );
}
