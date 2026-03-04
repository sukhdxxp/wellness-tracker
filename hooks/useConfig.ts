import { useState, useEffect, useCallback } from 'react';
import { AppConfig } from '@/types';
import { DEFAULT_CONFIG } from '@/config/defaults';
import * as storage from '@/lib/storage';

export function useConfig() {
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    storage.loadConfig().then(c => {
      setConfig(c);
      setLoading(false);
    });
  }, []);

  const updateConfig = useCallback(async (newConfig: AppConfig) => {
    setConfig(newConfig);
    await storage.saveConfig(newConfig);
  }, []);

  const resetConfig = useCallback(async () => {
    setConfig(DEFAULT_CONFIG);
    await storage.saveConfig(DEFAULT_CONFIG);
  }, []);

  return { config, loading, updateConfig, resetConfig };
}
