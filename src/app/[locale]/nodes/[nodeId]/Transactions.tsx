'use client';

import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import Link from 'next/link';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '~/components/ui/tooltip';

import { getGraphNodeTransactions } from '~/services/explorer/fetcher';
import { dayjs, trunkLongStr } from '~/utils/util';

export default function Transactions({ nodeId }: { nodeId: string }) {
  const { data } = useQuery({
    queryKey: ['NodeTransactions', nodeId],
    queryFn: () => getGraphNodeTransactions(nodeId),
    refetchInterval: 1000 * 60 * 5,
  });

  console.log('Transactions---', data);

  const txs = useMemo(() => {
    if (data?.data && data.data.length > 0) {
      return data.data.map(({ attributes }) => {
        return {
          ...attributes,
          at: dayjs.unix(attributes.blockTimestamp / 1000).format('YYYY-MM-DD HH:mm:ss'),
        };
      });
    }
    return null;
  }, [data]);

  if (!txs) return null;

  return (
    <div className="flex flex-col gap-2 md:min-w-[350px] min-w-0">
      <h1>Transactions</h1>
      {txs.map((tx) =>
        tx.isOpen ? (
          <div key={tx.txHash} className="mt-3">
            <p>at {tx.at}</p>
            <p>By {trunkLongStr(tx.txHash, 8, 8)}</p>
          </div>
        ) : (
          <div key={tx.txHash} className="mt-3">
            <p>at {tx.at}</p>
            {tx.closeAccounts.map((acc, i) => (
              <div key={acc.addressHash}>
                <span>{i === 0 ? 'To' : 'And'}</span>
                <div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div>{trunkLongStr(acc.addressHash, 8, 8)}</div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <Link href={`/address/${acc.addressHash}`} className="monospace">
                          <div>{trunkLongStr(acc.addressHash, 8, 8)}</div>
                        </Link>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

                  <span>({acc.capacity})</span>
                </div>
              </div>
            ))}
          </div>
        ),
      )}
    </div>
  );
}
