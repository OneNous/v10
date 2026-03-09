# Staging Testing & Rollback Plan

This plan defines staging test expectations and a rollback procedure that mirrors production behavior as closely as possible.

## Staging Testing

### Goals

- Validate functionality, integration points, and critical flows end-to-end.
- Verify performance, accessibility, and stability before release.
- Ensure changes are safe to promote to production.

### Environment Parity

- Use the same build command as production: `npm run build`.
- Serve the production build in staging: `npm run preview`.
- Ensure env vars match production values (non-secret equivalents where applicable).

### Test Scope

- **Functional**: Run Playwright E2E suite, plus smoke and user story tests.
- **Integration**: Validate page renders with data sources and scripts.
- **Performance**: Run Lighthouse CI on key pages.
- **Accessibility**: Include Lighthouse a11y audits and critical ARIA checks.
- **Security**: Run `npm audit` and review Dependabot alerts.

### Recommended Commands

```
npm run format:check
npm run check
npm run test
npm run build
npm run preview
npm run test:e2e
npm run check:lighthouse
npm audit --audit-level=high
```

### Test Evidence

- Save CI logs for each run.
- Store Lighthouse reports if a run fails thresholds.
- Record any manual UAT sign-off notes.

## Rollback Plan

### Triggers

- Production incident affecting availability, data integrity, or key user flows.
- Severity-1 regression identified post-release.

### Preconditions

- Latest stable release tag identified.
- Build artifacts available for the last stable release.
- Monitoring or user reports confirm the regression.

### Rollback Steps

1. **Announce rollback** in the engineering channel with incident ID and scope.
2. **Redeploy the last stable build** from the previous release tag.
3. **Verify** critical pages load and key flows (home → services, contact form).
4. **Monitor** error rates and performance for 30–60 minutes post-rollback.
5. **Document** root cause and follow-up actions.

### Backup & Recovery

- Ensure production data sources are backed up before release.
- Avoid schema changes without a tested rollback path.
- Keep previous build artifacts for at least 2 releases.

### Communication Plan

- Notify stakeholders of rollback start and expected duration.
- Provide a post-incident update with outcome and next steps.

## Ownership

- Release owner: Engineering lead on rotation.
- UAT sign-off: Product owner or delegate.
