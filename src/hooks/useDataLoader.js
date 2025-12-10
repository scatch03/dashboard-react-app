import { useState, useEffect, useCallback } from "react";
import { fetchAnalyticsData } from "../utils/api";

export function useDataLoader() {
  const [data, setData] = useState({});
 
  const loadData = useCallback(async () => {
    setData({})
    try {
      const result = await fetchAnalyticsData();
      if (result.error) throw new Error(result.error);
      setData(result);
    } catch (e) {
      setData({ error: e.message || "Помилка завантаження"});
    } 
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const reload = useCallback(() => {
    loadData();
  }, [loadData]);

  return { data, reload };
}