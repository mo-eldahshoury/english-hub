"use client";
import { useCallback, useEffect, useState } from "react";
import { getResources } from "@/services/resourceService";
import type { GradeSlug, Resource } from "@/types/resource";

export function useResources(grade?: GradeSlug) {
  const [items, setItems] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const reload = useCallback(() => {
    getResources(grade)
      .then((data) => { setItems(data); setError(false); })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [grade]);
  useEffect(reload, [reload]);
  return { items, loading, error, reload };
}
