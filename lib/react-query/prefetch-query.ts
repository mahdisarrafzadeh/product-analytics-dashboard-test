import { dehydrate, QueryClient } from "@tanstack/react-query";

import { createQueryClient } from "@/lib/react-query/create-query-client";

export async function prefetchQuery(
  prefetch: (queryClient: QueryClient) => Promise<unknown>,
) {
  const queryClient = createQueryClient();
  await prefetch(queryClient);
  return { queryClient, dehydratedState: dehydrate(queryClient) };
}
