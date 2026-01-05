import { ApiClient, createApiClient } from "./client";

export type BaseRepository = {
  client: ApiClient;
};

export function createBaseRepository(baseURL?: string): BaseRepository {
  const client = baseURL
    ? createApiClient({ baseURL })
    : createApiClient({
        baseURL: process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com",
      });

  return { client };
}
