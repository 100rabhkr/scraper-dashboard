"use client";

import { useState, useCallback, useRef } from "react";
import { scrapeApi } from "@/lib/api-client";
import { PaginationInfo } from "@/lib/types";
import { EndpointConfig } from "@/lib/endpoints";

export function useScraper(endpoint: EndpointConfig | null) {
  const [data, setData] = useState<unknown>(null);
  const [allItems, setAllItems] = useState<unknown[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cached, setCached] = useState(false);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const lastFormValues = useRef<Record<string, unknown>>({});

  const execute = useCallback(
    async (formValues: Record<string, unknown>) => {
      if (!endpoint) return;
      setIsLoading(true);
      setError(null);
      setAllItems([]);
      setData(null);
      lastFormValues.current = formValues;

      try {
        const cleanBody = Object.fromEntries(
          Object.entries(formValues).filter(([, v]) => v !== "" && v !== undefined)
        );
        const result = await scrapeApi(endpoint.apiPath, cleanBody);

        if (!result.success) {
          setError(result.error || "Unknown error");
          return;
        }

        setData(result.data);
        setCached(result.cached);
        setPagination(result.pagination);

        if (endpoint.dataShape === "list" && Array.isArray(result.data)) {
          setAllItems(result.data);
        }
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    },
    [endpoint]
  );

  const loadMore = useCallback(async () => {
    if (!endpoint || !pagination?.has_next_page || !pagination.end_cursor) return;
    setIsLoading(true);

    try {
      const body = { ...lastFormValues.current, end_cursor: pagination.end_cursor };
      const cleanBody = Object.fromEntries(
        Object.entries(body).filter(([, v]) => v !== "" && v !== undefined)
      );
      const result = await scrapeApi(endpoint.apiPath, cleanBody);

      if (!result.success) {
        setError(result.error || "Unknown error");
        return;
      }

      setCached(result.cached);
      setPagination(result.pagination);

      if (Array.isArray(result.data)) {
        setAllItems((prev) => [...prev, ...(result.data as unknown[])]);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, [endpoint, pagination]);

  const reset = useCallback(() => {
    setData(null);
    setAllItems([]);
    setError(null);
    setCached(false);
    setPagination(null);
  }, []);

  return { data, allItems, isLoading, error, cached, pagination, execute, loadMore, reset };
}
