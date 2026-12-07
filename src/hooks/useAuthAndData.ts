import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  onAuthStateChanged,
  OperationType,
  signInWithPopup,
  signOut,
  type User,
} from '../firebase';

export type FitnessGoal = 'emagrecimento' | 'definicao' | 'condicionamento';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  goal: FitnessGoal;
  availableMinutes: number;
  currentWeightKg: number;
  targetWeightKg: number;
  dailyCalorieTarget: number;
  dailyWaterTargetMl: number;
}

export interface WorkoutLogItem {
  id: string;
  ownerId: string;
  workoutId: string;
  workoutTitle: string;
  durationMinutes: number;
  caloriesBurned: number;
  exercisesCompleted: number;
  completedAtMs: number;
}

export interface DailyDietState {
  dateKey: string;
  dietPlanId: string;
  completedMealIds: string[];
  waterMl: number;
  caloriesConsumed: number;
  weightKg: number;
}

export interface WeightEntry {
  dateKey: string;
  weightKg: number;
}

function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function clamp(val: number, min: number, max: number): number {
  if (Number.isNaN(val)) return min;
  return Math.min(max, Math.max(min, val));
}

function sanitizeId(raw: string, maxLen = 64): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, maxLen);
  return cleaned || 'default';
}

export function useAuthAndData() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [dataLoading, setDataLoading] = useState(false);

  const todayKey = useMemo(() => getTodayDateKey(), []);

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLogItem[]>([]);
  const [weightHistory, setWeightHistory] = useState<WeightEntry[]>([]);
  const [dailyDiet, setDailyDiet] = useState<DailyDietState>({
    dateKey: todayKey,
    dietPlanId: 'deficit-moderado-1650',
    completedMealIds: [],
    waterMl: 500,
    caloriesConsumed: 0,
    weightKg: 82,
  });
  const [dietDocExists, setDietDocExists] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadUserData = useCallback(
    async (firebaseUser: User) => {
      setDataLoading(true);
      const uid = firebaseUser.uid;
      const userPath = `users/${uid}`;

      try {
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          const data = userSnap.data();
          const loadedProfile: UserProfile = {
            uid,
            displayName: String(data.displayName || firebaseUser.displayName || 'Atleta'),
            email: String(data.email || firebaseUser.email || ''),
            goal: (['emagrecimento', 'definicao', 'condicionamento'].includes(data.goal)
              ? data.goal
              : 'emagrecimento') as FitnessGoal,
            availableMinutes: Number(data.availableMinutes) || 15,
            currentWeightKg: Number(data.currentWeightKg) || 82,
            targetWeightKg: Number(data.targetWeightKg) || 75,
            dailyCalorieTarget: Number(data.dailyCalorieTarget) || 1650,
            dailyWaterTargetMl: Number(data.dailyWaterTargetMl) || 2800,
          };
          setProfile(loadedProfile);
        } else {
          const defaultName = (firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Atleta')
            .trim()
            .slice(0, 80);
          const defaultEmail = (firebaseUser.email || 'usuario@corpolivre.app').trim().slice(0, 160);
          const newProfilePayload = {
            uid,
            displayName: defaultName,
            email: defaultEmail,
            goal: 'emagrecimento' as FitnessGoal,
            availableMinutes: 15,
            currentWeightKg: 82,
            targetWeightKg: 75,
            dailyCalorieTarget: 1650,
            dailyWaterTargetMl: 2800,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, newProfilePayload);
          setProfile({
            uid,
            displayName: defaultName,
            email: defaultEmail,
            goal: 'emagrecimento',
            availableMinutes: 15,
            currentWeightKg: 82,
            targetWeightKg: 75,
            dailyCalorieTarget: 1650,
            dailyWaterTargetMl: 2800,
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, userPath);
      }

      const logsPath = 'workoutLogs';
      try {
        const logsQuery = query(
          collection(db, logsPath),
          where('ownerId', '==', uid),
          limit(30)
        );
        const snap = await getDocs(logsQuery);
        const items: WorkoutLogItem[] = snap.docs.map((d) => {
          const data = d.data();
          const ts = data.completedAt as Timestamp | undefined;
          return {
            id: d.id,
            ownerId: String(data.ownerId),
            workoutId: String(data.workoutId),
            workoutTitle: String(data.workoutTitle),
            durationMinutes: Number(data.durationMinutes) || 10,
            caloriesBurned: Number(data.caloriesBurned) || 100,
            exercisesCompleted: Number(data.exercisesCompleted) || 5,
            completedAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
          };
        });
        items.sort((a, b) => b.completedAtMs - a.completedAtMs);
        setWorkoutLogs(items);
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, logsPath);
      }

      const dietPath = 'dailyDietLogs';
      try {
        const dietQuery = query(
          collection(db, dietPath),
          where('ownerId', '==', uid),
          limit(14)
        );
        const dietListSnap = await getDocs(dietQuery);
        const history: WeightEntry[] = [];
        let foundToday = false;

        for (const d of dietListSnap.docs) {
          const data = d.data();
          const dKey = String(data.dateKey || '');
          const wKg = Number(data.weightKg);
          if (dKey && wKg >= 30 && wKg <= 300) {
            history.push({ dateKey: dKey, weightKg: wKg });
          }
          if (dKey === todayKey) {
            foundToday = true;
            setDietDocExists(true);
            setDailyDiet({
              dateKey: dKey,
              dietPlanId: String(data.dietPlanId || 'deficit-moderado-1650'),
              completedMealIds: Array.isArray(data.completedMealIds)
                ? data.completedMealIds.map(String).slice(0, 10)
                : [],
              waterMl: Number(data.waterMl) || 0,
              caloriesConsumed: Number(data.caloriesConsumed) || 0,
              weightKg: wKg || 82,
            });
          }
        }

        history.sort((a, b) => a.dateKey.localeCompare(b.dateKey));
        setWeightHistory(history);
        if (!foundToday) {
          setDietDocExists(false);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, dietPath);
      } finally {
        setDataLoading(false);
      }
    },
    [todayKey]
  );

  useEffect(() => {
    if (authReady && user) {
      void loadUserData(user);
    } else if (authReady && !user) {
      setProfile(null);
      setWorkoutLogs([]);
      setWeightHistory([]);
      setDietDocExists(false);
    }
  }, [authReady, user, loadUserData]);

  const loginWithGoogle = useCallback(async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      return true;
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      if (msg.includes('popup-closed-by-user')) {
        setAuthError('Janela de login fechada antes da conclusão. Tente novamente.');
      } else if (msg.includes('popup-blocked')) {
        setAuthError('O navegador bloqueou o pop-up de login. Permita pop-ups para continuar.');
      } else {
        setAuthError('Não foi possível autenticar agora. Verifique sua conexão e tente novamente.');
      }
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const updateUserGoals = useCallback(
    async (updates: {
      displayName?: string;
      goal?: FitnessGoal;
      availableMinutes?: number;
      currentWeightKg?: number;
      targetWeightKg?: number;
      dailyCalorieTarget?: number;
      dailyWaterTargetMl?: number;
    }) => {
      if (!user || !profile) return;
      const merged: UserProfile = {
        ...profile,
        displayName: (updates.displayName ?? profile.displayName).trim().slice(0, 80) || 'Atleta',
        goal: updates.goal ?? profile.goal,
        availableMinutes: clamp(updates.availableMinutes ?? profile.availableMinutes, 5, 90),
        currentWeightKg: clamp(updates.currentWeightKg ?? profile.currentWeightKg, 30, 300),
        targetWeightKg: clamp(updates.targetWeightKg ?? profile.targetWeightKg, 30, 300),
        dailyCalorieTarget: clamp(updates.dailyCalorieTarget ?? profile.dailyCalorieTarget, 1000, 5000),
        dailyWaterTargetMl: clamp(updates.dailyWaterTargetMl ?? profile.dailyWaterTargetMl, 1000, 6000),
      };

      const path = `users/${user.uid}`;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          displayName: merged.displayName,
          goal: merged.goal,
          availableMinutes: merged.availableMinutes,
          currentWeightKg: merged.currentWeightKg,
          targetWeightKg: merged.targetWeightKg,
          dailyCalorieTarget: merged.dailyCalorieTarget,
          dailyWaterTargetMl: merged.dailyWaterTargetMl,
          updatedAt: serverTimestamp(),
        });
        setProfile(merged);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [user, profile]
  );

  const logCompletedWorkout = useCallback(
    async (payload: {
      workoutId: string;
      workoutTitle: string;
      durationMinutes: number;
      caloriesBurned: number;
      exercisesCompleted: number;
    }) => {
      if (!user) return false;
      const logId = `${sanitizeId(payload.workoutId, 32)}_${Date.now()}`;
      const path = `workoutLogs/${logId}`;
      const cleanRecord = {
        ownerId: user.uid,
        workoutId: sanitizeId(payload.workoutId, 64),
        workoutTitle: payload.workoutTitle.trim().slice(0, 120),
        durationMinutes: clamp(Math.round(payload.durationMinutes), 1, 180),
        caloriesBurned: clamp(Math.round(payload.caloriesBurned), 5, 2000),
        exercisesCompleted: clamp(Math.round(payload.exercisesCompleted), 1, 40),
        completedAt: serverTimestamp(),
      };
      try {
        await setDoc(doc(db, 'workoutLogs', logId), cleanRecord);
        setWorkoutLogs((prev) => [
          {
            id: logId,
            ownerId: cleanRecord.ownerId,
            workoutId: cleanRecord.workoutId,
            workoutTitle: cleanRecord.workoutTitle,
            durationMinutes: cleanRecord.durationMinutes,
            caloriesBurned: cleanRecord.caloriesBurned,
            exercisesCompleted: cleanRecord.exercisesCompleted,
            completedAtMs: Date.now(),
          },
          ...prev,
        ]);
        return true;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [user]
  );

  const deleteWorkoutLog = useCallback(
    async (logId: string) => {
      if (!user) return;
      const safeId = sanitizeId(logId, 128);
      const path = `workoutLogs/${safeId}`;
      try {
        await deleteDoc(doc(db, 'workoutLogs', safeId));
        setWorkoutLogs((prev) => prev.filter((item) => item.id !== safeId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [user]
  );

  const saveDailyDietState = useCallback(
    async (nextState: DailyDietState) => {
      const normalized: DailyDietState = {
        dateKey: todayKey,
        dietPlanId: sanitizeId(nextState.dietPlanId, 64),
        completedMealIds: nextState.completedMealIds.map((id) => sanitizeId(id, 64)).slice(0, 10),
        waterMl: clamp(Math.round(nextState.waterMl), 0, 8000),
        caloriesConsumed: clamp(Math.round(nextState.caloriesConsumed), 0, 6000),
        weightKg: clamp(Number(nextState.weightKg.toFixed(1)), 30, 300),
      };
      setDailyDiet(normalized);

      if (!user) return;

      const docId = `${user.uid}_${todayKey}`;
      const path = `dailyDietLogs/${docId}`;
      const ref = doc(db, 'dailyDietLogs', docId);

      try {
        if (dietDocExists) {
          await updateDoc(ref, {
            dietPlanId: normalized.dietPlanId,
            completedMealIds: normalized.completedMealIds,
            waterMl: normalized.waterMl,
            caloriesConsumed: normalized.caloriesConsumed,
            weightKg: normalized.weightKg,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(ref, {
            ownerId: user.uid,
            dateKey: normalized.dateKey,
            dietPlanId: normalized.dietPlanId,
            completedMealIds: normalized.completedMealIds,
            waterMl: normalized.waterMl,
            caloriesConsumed: normalized.caloriesConsumed,
            weightKg: normalized.weightKg,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setDietDocExists(true);
        }
        setWeightHistory((prev) => {
          const filtered = prev.filter((item) => item.dateKey !== normalized.dateKey);
          return [...filtered, { dateKey: normalized.dateKey, weightKg: normalized.weightKg }].sort(
            (a, b) => a.dateKey.localeCompare(b.dateKey)
          );
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [user, todayKey, dietDocExists]
  );

  return {
    authReady,
    user,
    authLoading,
    authError,
    dataLoading,
    profile,
    workoutLogs,
    weightHistory,
    dailyDiet,
    loginWithGoogle,
    logout,
    updateUserGoals,
    logCompletedWorkout,
    deleteWorkoutLog,
    saveDailyDietState,
  };
}
