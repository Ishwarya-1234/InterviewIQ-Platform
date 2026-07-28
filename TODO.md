# Dashboard Polish - TODO

## Issues Found (After Analysis)

### 1. TypeScript Errors in ResetPassword.tsx

- **Unused imports:** `lazy`, `Suspense`, `CheckCircle` (from line 2)
- `noUnusedLocals: true` in tsconfig → will fail build

### 2. Placeholder Pages Have Unused `user` Destructuring

- ResumeAnalyzer.tsx, MockInterview.tsx, CareerRoadmap.tsx, JobTracker.tsx, SettingsPage.tsx all:
  ```ts
  const { user } = useAuth(); // `user` is destructured but never used
  ```
- With `noUnusedLocals: true`, this will cause TS errors

### 3. Dashboard.tsx Has Broken JSX

- Missing closing `</div>` for the Quick Actions grid
- Missing closing `</div>` for the outer `space-y-6` div
- Missing closing `</DashboardLayout>` tag alignment issue

### 4. Sidebar Navigation - Already Works

- `DashboardSidebar.tsx` already has `Link` components with correct paths
- Uses `useLocation()` for active highlighting ✓
- But need to ensure the routes are configured correctly in App.tsx (they are)

### 5. Quick Action Cards - Already Works

- `Dashboard.tsx` already has `onClick={() => navigate(action.path)}` ✓
- Paths map correctly to existing routes ✓

### 6. Greeting Enhancement

- Need to update `getGreeting()` to use "Welcome back" fallback
- Already has time-based greeting but format can be improved

## Plan

### Step 1: Fix TypeScript Errors

- Remove unused imports in ResetPassword.tsx (`lazy`, `Suspense`, `CheckCircle`)
- Remove unused `{ user }` destructuring from all 5 placeholder pages

### Step 2: Fix Dashboard.tsx JSX Structure

- Add missing closing `</div>` tags

### Step 3: Update Greeting

- Improve `getGreeting()` to produce better formatted greeting

### Step 4: Verify Sidebar Active Highlighting (already working)

- Confirm `useLocation` logic is correct

### Step 5: Build Verification

- Run `tsc --noEmit` to verify zero errors
