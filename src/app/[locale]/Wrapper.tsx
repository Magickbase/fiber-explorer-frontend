'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type react from 'react';

type Props = {
  children: react.ReactNode;
};

export default async function Wrapper({ children }: Props) {
  const queryClient = new QueryClient();

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
