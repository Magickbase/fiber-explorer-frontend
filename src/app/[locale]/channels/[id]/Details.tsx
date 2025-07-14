'use client';

import { useQuery } from '@tanstack/react-query';

// import { useMemo } from 'react';
import { getFiberChannel } from '~/services/explorer/fetcher';

export default function Details({ id }: { id: string }) {
  const { data } = useQuery({
    queryKey: ['channel', id],
    queryFn: () => getFiberChannel(id),
    refetchInterval: 1000 * 60 * 5,
  });

  console.log('Channels---', data, id);

  return <div className="flex flex-col gap-2 md:min-w-[350px] min-w-0">Channel Details</div>;
}
