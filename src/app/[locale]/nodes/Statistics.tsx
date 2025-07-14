'use client';

import { useQuery } from '@tanstack/react-query';
import BigNumber from 'bignumber.js';
import { useMemo } from 'react';
import * as R from 'remeda';

import { getStatistics } from '~/services/explorer/fetcher';
import { localeNumberString } from '~/utils/util';

const REFETCH_INTERVAL = 1000 * 60 * 5;

export default function Statistics() {
  const { data, isSuccess } = useQuery({
    queryKey: ['statistics'],
    queryFn: getStatistics,
    refetchInterval: REFETCH_INTERVAL,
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
    <div className="flex flex-col gap-2 md:min-w-[350px] min-w-0">
      <h1>Fiber Network Explorer</h1>

      <p>Total Channels</p>
      <p>{localeNumberString(info.totalChannels)}</p>

      <p>Total Value Locked</p>
      <p>{localeNumberString(info.totalCapacity)}</p>

      <p>Total Nodes</p>
      <p>{localeNumberString(info.totalNodes)}</p>

      <p>Total Trading Volume</p>
      <p>{localeNumberString(info.totalLiquidity)}</p>
    </div>
  );
}
