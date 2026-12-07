# Security Specification: CorpoLivre

## 1. Data Invariants
1. **UserProfile (`/users/{userId}`)**: Contains PII (`email`, `displayName`, body weight). Only the authenticated, email-verified owner (`request.auth.uid == userId`) can `get`, `create`, or `update` their own profile. Blanket `list` is forbidden (`allow list: if false;`). `uid` and `createdAt` are immutable after creation; timestamps must equal `request.time`.
2. **WorkoutLog (`/workoutLogs/{logId}`)**: Belongs strictly to a single owner (`ownerId == request.auth.uid`). `list` queries are explicitly enforced at the rule level via `resource.data.ownerId == request.auth.uid`. Logs are append-only (`update` forbidden) and owner-deletable.
3. **DailyDietLog (`/dailyDietLogs/{logId}`)**: Belongs strictly to a single owner (`ownerId == request.auth.uid`). `completedMealIds` is strictly bounded to `<= 10` items and type-checked on the first element when non-empty. `ownerId`, `dateKey`, and `createdAt` are immutable after creation.

## 2. The "Dirty Dozen" Adversarial Payloads
1. Unauthenticated read on `/users/userA` -> `PERMISSION_DENIED`
2. Authenticated User B reading `/users/userA` (PII Leak) -> `PERMISSION_DENIED`
3. Authenticated User A running `list` on `/users` -> `PERMISSION_DENIED`
4. Unverified email user creating `/users/userA` -> `PERMISSION_DENIED`
5. User A creating `/users/userA` with `uid: "userB"` (Identity Spoofing) -> `PERMISSION_DENIED`
6. User A creating `/users/userA` with extra ghost field `isAdmin: true` (Shadow Field) -> `PERMISSION_DENIED`
7. User A updating `/users/userA` changing `createdAt` or `uid` (Immortal Field Tamper) -> `PERMISSION_DENIED`
8. User A creating `/workoutLogs/log1` with client-forged `completedAt` != `request.time` -> `PERMISSION_DENIED`
9. User B querying `/workoutLogs` without `ownerId == userB` filter -> `PERMISSION_DENIED`
10. User A creating `/dailyDietLogs/log1` with `completedMealIds` array of 15 items (Array Flood) -> `PERMISSION_DENIED`
11. User A injecting 2KB junk document ID into `/workoutLogs/{longId}` (ID Poisoning) -> `PERMISSION_DENIED`
12. User A updating `/dailyDietLogs/log1` with `waterMl: 999999` (Boundary Overflow) -> `PERMISSION_DENIED`
