import { useState, useEffect, useCallback } from 'react';

const cache = new Map();

export default function useCustomQuery({ queryKey, queryFn, enabled = true }) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(enabled);
  const [error, setError] = useState(null);

  const key = JSON.stringify(queryKey);

  const fetchData = useCallback(async (force = false) => {
    if (!force && cache.has(key)) {
      setData(cache.get(key));
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const result = await queryFn();
      cache.set(key, result);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, [key, queryFn]);

  useEffect(() => {
    if (enabled) {
      fetchData();
    }
  }, [enabled, fetchData]);

  return { data, isLoading, error, refetch: () => fetchData(true) };
}
