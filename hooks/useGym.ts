import { useState, useEffect, useCallback } from 'react';
import { GymSession, GymExercise } from '@/types';
import * as storage from '@/lib/storage';
import { todayKey } from '@/lib/dateUtils';

function createEmptySession(): GymSession {
  return {
    date: todayKey(),
    ts: Date.now(),
    muscleGroup: 'push',
    sessionRating: 'good',
    painBefore: 3,
    painAfter: 3,
    energyBefore: 5,
    notes: '',
    exercises: [],
  };
}

function createEmptyExercise(): GymExercise {
  return {
    name: '',
    sets: 3,
    reps: '10',
    weightKg: undefined,
    pain: 0,
    doability: 'moderate',
    note: '',
  };
}

export function useGym() {
  const [session, setSession] = useState<GymSession>(createEmptySession());
  const [allSessions, setAllSessions] = useState<Record<string, GymSession>>({});
  const [loading, setLoading] = useState(true);
  const key = todayKey();

  const reload = useCallback(async () => {
    const [existing, allData] = await Promise.all([storage.loadGymSession(key), storage.loadAll()]);
    if (existing) setSession(existing);
    else setSession(createEmptySession());
    setAllSessions(allData.gym || {});
    setLoading(false);
  }, [key]);

  useEffect(() => { reload(); }, [reload]);

  const save = useCallback(async () => {
    const toSave = { ...session, ts: Date.now(), date: key };
    setSession(toSave);
    await storage.saveGymSession(key, toSave);
    const allData = await storage.loadAll();
    setAllSessions(allData.gym || {});
  }, [session, key]);

  const setSessionField = useCallback(<K extends keyof GymSession>(field: K, value: GymSession[K]) => {
    setSession(prev => ({ ...prev, [field]: value }));
  }, []);

  const addExercise = useCallback(() => {
    setSession(prev => ({
      ...prev,
      exercises: [...prev.exercises, createEmptyExercise()],
    }));
  }, []);

  const updateExercise = useCallback((index: number, exercise: GymExercise) => {
    setSession(prev => {
      const exercises = [...prev.exercises];
      exercises[index] = exercise;
      return { ...prev, exercises };
    });
  }, []);

  const removeExercise = useCallback((index: number) => {
    setSession(prev => ({
      ...prev,
      exercises: prev.exercises.filter((_, i) => i !== index),
    }));
  }, []);

  return {
    session, allSessions, loading, save, reload,
    setSessionField, addExercise, updateExercise, removeExercise,
  };
}
