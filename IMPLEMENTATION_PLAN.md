# Implementation Plan - Admin Dashboard Fixes

## Goal

Fix `403 Forbidden` errors on admin dashboard actions (creating projects/posts) and resolve deprecated dependency warnings.

## User Review Required

> [!IMPORTANT]
> The current errors on the live site (`admin.shreesh-sree.dev`) strongly suggest that the previous fixes (CSP relaxation and Middleware activation) have **not yet been deployed**. The 403 errors on `speed-insights` and Server Actions are consistent with the strict CSP and missing middleware from the state before our fixes.

## Proposed Changes

### Portfolio Admin

#### [MODIFY] [next.config.ts](file:///c:/Users/Shreesh/Documents/Portfolio-Shreesh/portfolio-admin/next.config.ts)

- Already modified in previous steps to relax `contentSecurityPolicy`.
- **Verification Needed**: Ensure `connect-src` includes `https://*.supabase.co` and `https://*.vercel-insights.com`.

#### [MODIFY] [middleware.ts](file:///c:/Users/Shreesh/Documents/Portfolio-Shreesh/portfolio-admin/src/middleware.ts)

- Already renamed from `proxy.ts`. usage of `supabase.auth.getUser()` is correct.
- **Action**: Verify `cookie` handling options if cross-subdomain auth is required (currently assumes same-domain or independent auth).

#### Build & Deploy Logic

- The user needs to trigger a deployment for `portfolio-admin`.

## Verification Plan

### Automated Tests

- Run `npm run build` in `portfolio-admin` to ensure no build errors (already verified).
- **New**: Start local dev server (`npm run dev`) for `portfolio-admin` and manually test strict admin routes and form submissions if possible (requires env vars).

### Manual Verification

1.  **Local Test**:
    - Start `portfolio-admin` with `npm run dev`.
    - Navigate to `/admin/projects/new`.
    - Attempt to create a project.
    - Check browser console for 403s or CSP errors.
2.  **Deployment Verification**:
    - Ask user to deploy.
    - Check live site `admin.shreesh-sree.dev` console.
    - Verify `middleware` is active (redirects when logged out).
    - Verify `speed-insights` 200 OK.
