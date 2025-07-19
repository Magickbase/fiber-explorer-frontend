'use client';

import { type ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';

import { trunkLongStr } from '~/utils/util';

import CloseLink from './closeLink.svg';
import OpenLink from './openLink.svg';

export type AmountRow = {
  value: string | number;
  icon: string | null;
  symbol: string | null;
};

export type Node = {
  nodeName: string;
  autoAcceptMinCkbFundingAmount: string;
  totalCapacity: string;
  openChannelsCount: string;
  times: {
    firstSeen: string;
    lastUpdate: string;
  };
  nodeId: string;
  addresses: string[];
};

export const columns: ColumnDef<Node>[] = [
  {
    accessorKey: 'nodeName',
    header: () => <div>Alias</div>,
    cell: ({ row }) => {
      return <div>{row.getValue('nodeName')}</div>;
    },
  },
  {
    accessorKey: 'autoAcceptMinCkbFundingAmount',
    header: () => <div>Auto-accepting Threshold</div>,
    cell: ({ row }) => {
      return <div>{row.getValue('autoAcceptMinCkbFundingAmount')} CKB</div>;
    },
  },
  {
    accessorKey: 'totalCapacity',
    header: () => <div>Capacity</div>,
    cell: ({ row }) => {
      return <div>{row.getValue('totalCapacity')} CKB</div>;
    },
  },
  {
    accessorKey: 'openChannelsCount',
    header: () => <div>Open Channels</div>,
    cell: ({ row }) => {
      return <div className="flex justify-center">{row.getValue('openChannelsCount')}</div>;
    },
  },
  {
    accessorKey: 'times',
    header: () => <div>First Seen/Last Update</div>,
    cell: ({ row }) => {
      const {
        firstSeen,
        lastUpdate,
      }: {
        firstSeen: string;
        lastUpdate: string;
      } = row.getValue('times');
      return (
        <div className="flex gap-[2px]">
          <OpenLink />
          <p>{firstSeen}</p>/
          <CloseLink />
          <p>{lastUpdate}</p>
        </div>
      );
    },
  },
  {
    accessorKey: 'nodeId',
    header: () => <div>Node ID</div>,
    cell: ({ row }) => {
      const nodeId: string = row.getValue('nodeId');
      return (
        <div>
          <Link className="inconsolata flex items-center gap-1 font-addressHex" href={`/nodes/${nodeId}`}>
            {trunkLongStr(nodeId)}
          </Link>
        </div>
      );
    },
  },
  {
    accessorKey: 'addresses',
    header: () => <div>Addresses</div>,
    cell: ({ row }) => {
      const addresses: string[] = row.getValue('addresses');
      return (
        <div>
          {addresses.map((address: string) => (
            <p key={address}>{trunkLongStr(address, 10, 10)}</p>
          ))}
        </div>
      );
    },
  },
];
