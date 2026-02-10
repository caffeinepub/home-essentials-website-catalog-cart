import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Category, Product } from '../backend';

export function useCategories() {
  const { actor, isFetching } = useActor();

  return useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProducts(categoryId?: bigint | null, search?: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products', categoryId?.toString(), search],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProducts(categoryId ?? null, search ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(productId: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Product>({
    queryKey: ['product', productId.toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getProductById(productId);
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}

