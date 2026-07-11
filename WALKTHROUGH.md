# Debugging Admin Dashboard & Main Site Improvements

## Issues Resolved

### 1. Main Website - 1-Hour Database Sync

- **Issue**: Need for automatic data synchronization every hour.
- **Fix**: Configured Incremental Static Regeneration (ISR) with a 1-hour revalidation window.
  - `src/app/page.tsx`: set `revalidate = 3600`.
  - `src/app/work/page.tsx`: set `revalidate = 3600`.
  - `src/app/thoughts/page.tsx`: `revalidate = 3600`.
- **Verification**: Build passes. Pages will now be static but revalidate in the background once every hour if new requests come in.

### 2. Main Website - Build Failure (JSX Namespace)

- **Issue**: `Type error: Cannot find namespace 'JSX'` in `FileTree.tsx`.
- **Cause**: React 19 type changes.
- **Fix**: Updated `renderNode` return type to `React.ReactNode` in `src/components/work/FileTree.tsx`.

### 3. Admin Dashboard - 403 Forbidden & Middleware

- **Issue**: Strict admin routes returning 403 Forbidden.
- **Cause**: Strict CSP and inactive middleware.
- **Fix**:
  - Relaxed CSP in `portfolio-admin/next.config.ts`.
  - Renamed `src/proxy.ts` to `src/middleware.ts`.

## Deployment Items

1. **Main Website**: Deploy `portfolio` project (contains build fix + 1-hour sync).
2. **Admin Dashboard**: Deploy `portfolio-admin` project (contains 403 fix + middleware activation).
