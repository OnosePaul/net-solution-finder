import { queryOptions } from '@tanstack/react-query';
import { homeProducts, comparisonData, catalogueOptions } from './catalogue-views.functions';
export const homeProductsQuery = () => queryOptions({ queryKey: ['home-products'], queryFn: () => homeProducts(), staleTime: 30_000 });
export const comparisonQuery = (a: string, b: string) => queryOptions({ queryKey: ['comparison', a, b], queryFn: () => comparisonData({ data: { a, b } }) });
export const productOptionsQuery = (q: string, limit: number) => queryOptions({ queryKey: ['catalogue-options', q, limit], queryFn: () => catalogueOptions({ data: { q, limit } }), staleTime: 30_000 });