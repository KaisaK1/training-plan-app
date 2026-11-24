import { useCallback, useEffect, useRef, useState } from 'react';

interface UseFetchOptions {
    enabled?: boolean;
    key?: string | number;
}

export function useFetch<T>(
    fetcher: () => Promise<T>,
    { enabled = true, key }: UseFetchOptions = {},
) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(enabled);
    const [error, setError] = useState<Error | null>(null);

    const fetcherRef = useRef(fetcher);
    const dataRef = useRef<T | null>(null);
    const requestId = useRef(0);

    useEffect(() => {
        fetcherRef.current = fetcher;
    }, [fetcher]);

    const refetch = useCallback(async () => {
        const id = ++requestId.current;
        const isInitialLoad = dataRef.current === null;

        if (isInitialLoad) {
            setLoading(true);
        }

        setError(null);

        try {
            const result = await fetcherRef.current();

            if (id === requestId.current) {
                dataRef.current = result;
                setData(result);
            }
        } catch (err) {
            if (id === requestId.current) {
                setError(
                    err instanceof Error
                        ? err
                        : new Error('Something went wrong'),
                );
            }
        } finally {
            if (id === requestId.current) {
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        if (enabled) {
            void refetch();
        }

        return () => {
            requestId.current += 1;
        };
    }, [enabled, key, refetch]);

    return { data, loading, error, refetch };
}
