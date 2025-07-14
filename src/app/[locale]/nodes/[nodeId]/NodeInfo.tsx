'use client';

import { useQuery } from '@tanstack/react-query';
import BigNumber from 'bignumber.js';
import numbro from 'numbro';
import { useMemo } from 'react';

import { getGraphNodeDetail } from '~/services/explorer/fetcher';
import { fetchIpsInfo, fetchPrices } from '~/services/utility';
import { getIpFromP2pAddr } from '~/utils/fiber';
import { dayjs, formatWithDecimal, localeNumberString } from '~/utils/util';

export default function NodeInfo({ nodeId }: { nodeId: string }) {
  const { data: nodeData } = useQuery({
    queryKey: ['graphNodeDetail', nodeId],
    queryFn: () => getGraphNodeDetail(nodeId),
    refetchInterval: 1000 * 60 * 5,
  });

  const ips =
    (nodeData?.data.attributes.addresses
      ?.filter((a) => !!a)
      .map(getIpFromP2pAddr)
      .filter((ip) => !!ip) as string[]) ?? [];

  const { data: ipInfos } = useQuery({
    queryKey: ['ipsInfo'],
    queryFn: () => (ips.length ? fetchIpsInfo(ips) : undefined),
    enabled: ips.length > 0,
  });

  const { data: prices } = useQuery({
    queryKey: ['prices'],
    queryFn: () => fetchPrices(),
    refetchInterval: 30000,
  });

  const info = useMemo(() => {
    let isps: string[] = [];
    if (nodeData?.data) {
      if (ipInfos?.ips) {
        isps = Object.values(ipInfos.ips).map((item) => `${item.isp} @${item.city}`);
      }
      return {
        ...nodeData.data.attributes,
        isps,
        firstSeen: dayjs.unix(Number(nodeData.data.attributes.createdTimestamp) / 1000).format('YYYY-MM-DD HH:mm:ss'),
        lastUpdate: dayjs
          .unix(Number(nodeData.data.attributes.lastUpdatedTimestamp) / 1000)
          .format('YYYY-MM-DD HH:mm:ss'),
        totalCapacity: numbro(formatWithDecimal(nodeData.data.attributes.totalCapacity, 8)).format({
          thousandSeparated: true,
          mantissa: 2,
          average: true,
        }),
        autoAcceptMinCkbFundingAmount: localeNumberString(
          formatWithDecimal(nodeData.data.attributes.autoAcceptMinCkbFundingAmount, 8),
        ),
      };
    }
    return null;
  }, [nodeData, ipInfos]);

  const liquidityList = useMemo(() => {
    if (nodeData?.data?.attributes.udtCfgInfos) {
      return nodeData.data.attributes.udtCfgInfos.map((item) => {
        const { price } = prices?.price[item.typeHash] ?? { price: 0 };
        const liquidity = formatWithDecimal(item.totalLiquidity, Number(item.decimal));
        return {
          ...item,
          liquidity: numbro(liquidity).format({
            thousandSeparated: true,
            mantissa: 2,
            average: true,
          }),
          usd: numbro(BigNumber(liquidity).times(price)).format({
            thousandSeparated: true,
            mantissa: 2,
            average: true,
          }),
        };
      });
    }
    return [];
  }, [nodeData, prices]);

  if (!info) return null;

  return (
    <div className="flex flex-col gap-2 md:min-w-[350px] min-w-0">
      <h1>Fiber Network Node {info.nodeName} </h1>

      <div className="flex gap-8">
        <div className="flex-1">
          <div className="flex justify-between mb-8">
            <p>Addresses</p>
            {info.addresses.map((address) => (
              <p className="max-w-[300px] text-ellipsis overflow-hidden whitespace-nowrap" key={address}>
                {address}
              </p>
            ))}
          </div>
          <div className="flex justify-between mt-4">
            <p>ISP</p>
            {info.isps.map((isp) => (
              <p className="max-w-[300px] text-ellipsis overflow-hidden whitespace-nowrap" key={isp}>
                {isp}
              </p>
            ))}
          </div>
          <div className="flex justify-between mt-4">
            <p>First Seen</p>
            <p className="max-w-[300px] text-ellipsis overflow-hidden whitespace-nowrap">{info.firstSeen}</p>
          </div>
          <div className="flex justify-between mt-4">
            <p>Last Update</p>
            <p className="max-w-[300px] text-ellipsis overflow-hidden whitespace-nowrap">{info.lastUpdate}</p>
          </div>
          <div className="flex justify-between mt-4">
            <p>Capacity</p>
            <p className="max-w-[300px] text-ellipsis overflow-hidden whitespace-nowrap">{info.totalCapacity}</p>
          </div>
          <div className="flex justify-between mt-4">
            <p>Auto-accepting Threshold</p>
            <p className="max-w-[300px] text-ellipsis overflow-hidden whitespace-nowrap">
              {info.autoAcceptMinCkbFundingAmount} CKB
            </p>
          </div>
        </div>

        <div className="flex-1">
          <p className="mb-8">Total Liquidity</p>
          {liquidityList.map((item) => (
            <div key={item.typeHash}>
              <p>
                {item.liquidity} {item.symbol} ({item.usd} USD)
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
