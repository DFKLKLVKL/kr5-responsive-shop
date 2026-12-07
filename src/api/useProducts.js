import { useEffect, useState } from 'react';
import { getProductById, getProducts } from './productsApi';

export function useProducts(productId) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const request = productId === undefined
      ? getProducts(controller.signal)
      : getProductById(productId, controller.signal);

    request.then(data => {
      if (!controller.signal.aborted) setResult({ productId, attempt, data });
    }).catch(() => {
      if (!controller.signal.aborted) setResult({ productId, attempt, error: true });
    });

    return () => controller.abort();
  }, [productId, attempt]);

  const current = result?.productId === productId && result?.attempt === attempt;
  return {
    data: current ? result.data : undefined,
    error: current && result.error,
    loading: !current,
    retry: () => setAttempt(value => value + 1)
  };
}
