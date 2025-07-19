'use client';

import { useQuery } from '@tanstack/react-query';
import BigNumber from 'bignumber.js';
import Link from 'next/link';
import { useMemo } from 'react';
import * as R from 'remeda';

import { getStatistics } from '~/services/explorer/fetcher';
import { localeNumberString } from '~/utils/util';

import OutLinkIcon from './outLink.svg';
import TokensIcon from './tokens.svg';

export default function Statistics() {
  const { data, isSuccess } = useQuery({
    queryKey: ['statistics'],
    queryFn: getStatistics,
    refetchInterval: 1000 * 60 * 5,
  });

  const info = useMemo(() => {
    if (isSuccess && data.data && data.data.length > 0) {
      return {
        totalChannels: data.data[0]!.attributes.totalChannels,
        totalCapacity: data.data[0]!.attributes.totalCapacity,
        totalNodes: data.data[0]!.attributes.totalNodes,
        totalLiquidity: R.values(data.data[0]!.attributes.totalLiquidity).reduce(
          (acc: number, curr: string) => BigNumber(acc).plus(curr).toNumber(),
          0,
        ),
      };
    }
    return {
      totalChannels: 0,
      totalCapacity: 0,
      totalNodes: 0,
      totalLiquidity: 0,
    };
  }, [data, isSuccess]);

  return (
    <div>
      <h1 className="text-[20px] font-bold">Fiber Network Explorer</h1>
      <div className="mt-3 border-t-[1px] border-l-[1px] border-r-[4px] border-b-[4px] bg-white">
        <div className="flex justify-between">
          <div className="flex-1">
            <p>Total Channels</p>
            <p>{localeNumberString(info.totalChannels)}</p>
            <p>Total Nodes</p>
            <p>{localeNumberString(info.totalNodes)}</p>
          </div>
          <div className="flex-1">
            <p>Total Value Locked</p>
            <p>{localeNumberString(info.totalCapacity)}</p>

            <p>Total Trading Volume</p>
            <p>{localeNumberString(info.totalLiquidity)}</p>
          </div>
        </div>
        <div className="flex items-center justify-center border-t-[1px] py-4 gap-2">
          <p className="font-medium text-secondary mr-2">Support token</p>
          <p>1000+</p>
          <TokensIcon />
          <Link href="https://testnet.explorer.nervos.org/" target="_blank">
            <OutLinkIcon />
          </Link>
        </div>
      </div>
    </div>
  );
}
