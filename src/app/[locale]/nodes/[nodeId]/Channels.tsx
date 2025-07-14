'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useMemo } from 'react';

import { getGraphNodeChannels } from '~/services/explorer/fetcher';
import { type Channel } from '~/services/explorer/types';
import { parseNumericAbbr } from '~/utils/chart';
import { formalizeChannelAsset } from '~/utils/fiber';
import { localeNumberString } from '~/utils/util';

export default function Channels({ nodeId }: { nodeId: string }) {
  const { data } = useQuery({
    queryKey: ['nodeChannels', nodeId],
    queryFn: () => getGraphNodeChannels(nodeId),
    refetchInterval: 1000 * 60 * 5,
  });

  console.log('Channels---', data);

  const channels = useMemo(() => {
    if (data?.data && data.data.length > 0) {
      return data.data.map(({ attributes }: { attributes: Channel }) => {
        return {
          ...attributes,
        };
      });
    }
    return null;
  }, [data]);

  if (!channels) return null;

  return (
    <div className="flex flex-col gap-2 md:min-w-[350px] min-w-0">
      {channels.map((ch, i) => {
        const { totalLiquidity, funding } = formalizeChannelAsset(ch);

        const outPoint = {
          txHash: ch.channelOutpoint.slice(0, -8),
          index: parseInt(ch.channelOutpoint.slice(-8), 16),
        };

        const outpoint = `${outPoint.txHash}#${outPoint.index}`;

        return (
          <div key={ch.channelOutpoint}>
            <h1>Channel #{i + 1}</h1>
            <div>
              <div>Out Point</div>
              <Link href={`/transaction/${outPoint.txHash}#${outPoint.index}`}>
                <div>{outpoint.slice(0, -15)}</div>
                <div>{outpoint.slice(-15)}</div>
              </Link>
            </div>

            <div>
              <div>Liquidity</div>
              <div>
                <span>{`${parseNumericAbbr(totalLiquidity ?? 0)} ${funding.symbol}`}</span>
              </div>
            </div>

            <div>
              <div>Source</div>
              <div>
                {`${localeNumberString(funding.value ?? 0)} ${funding.symbol}`}
                from
                <Link href={`/address/${ch.ckbOpenTransactionInfo.addressHash}`}>
                  <div>{ch.ckbOpenTransactionInfo.addressHash.slice(0, -15)}</div>
                  <div>{ch.ckbOpenTransactionInfo.addressHash.slice(-15)}</div>
                </Link>
              </div>
            </div>
            <div>
              <div>Position</div>
              <div>
                On
                <Link href={`/block/${ch.ckbOpenTransactionInfo.blockNumber}`}>
                  {localeNumberString(ch.ckbOpenTransactionInfo.blockNumber)}
                </Link>
              </div>
            </div>

            <div>
              <h1>Nodes</h1>
              <div>
                <div>
                  <h3>First Node</h3>
                  <div>
                    <div>ID</div>
                    <div>
                      <Link className="monospace" href={`/fiber/graph/node/${ch.node1}`}>
                        <div>{`0x${ch.node1.slice(0, -8)}`}</div>
                        <div>{ch.node1.slice(-8)}</div>
                      </Link>
                    </div>
                  </div>
                  <div>
                    <div>Fee Rate</div>
                    <div>{`${localeNumberString(ch.updateInfoOfNode1.feeRate)} shannon/kB`}</div>
                  </div>
                </div>
                <div>
                  <h3>Second Node</h3>
                  <div>
                    <div>ID</div>
                    <div>{ch.node2}</div>
                  </div>
                  <div>
                    <div>Fee Rate</div>
                    <div>{`${localeNumberString(ch.updateInfoOfNode2.feeRate)} shannon/kB`}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
