export const ossContributions = [
  {
    id: 'OSS-003',
    repo: 'scipy/scipy',
    prNumber: '#26674',
    prUrl: 'https://github.com/scipy/scipy/pull/26674',
    notesUrl: 'https://github.com/gr-0x076/work-journal/blob/main/open-source/scipy/OSS-003-ndimage-filter-bounds.md',
    subsystem: 'ndimage · NI_FILTER_GOTO (ni_support.h)',
    status: 'MERGED',
    date: 'Nov 13, 2026',
    milestone: 'SciPy v2.0.0rc1',
    title: 'Fix out-of-bounds filter offset in NI_FILTER_GOTO',
    summary:
      'Fixed an out-of-bounds offset condition inside the ndimage iterator macro NI_FILTER_GOTO (scipy/ndimage/src/ni_support.h) when the filter footprint exceeds input dimensions, with a regression test for gh-26663.',
    snippetTitle: 'scipy/ndimage/src/ni_support.h (exact diff)',
    snippet: `- if (_pp < b1) {
+ if (b2 < b1) {
          _jj = _pp;
- } else if (_pp > b2 && b2 >= b1) {
+ } else if (_pp < b1) {
+         _jj = _pp;
+ } else if (_pp > b2) {
          _jj = _pp + b1 - b2;
  } else {
          _jj = b1;`,
  },
  {
    id: 'OSS-001',
    repo: 'scipy/scipy',
    prNumber: '#26540',
    prUrl: 'https://github.com/scipy/scipy/pull/26540',
    notesUrl: 'https://github.com/gr-0x076/work-journal/blob/main/open-source/scipy/OSS-001-mahalanobis-validation.md',
    subsystem: 'spatial.distance · mahalanobis',
    status: 'MERGED',
    date: 'Oct 28, 2026',
    milestone: 'SciPy 2.0.0',
    title: 'Validate VI inverse-covariance matrix shape in pdist / cdist',
    summary:
      'Added VI shape validation inside _validate_mahalanobis_kwargs for pdist and cdist (metric="mahalanobis") to prevent buffer over-reads and silent wrong outputs (gh-26526), with regression tests.',
    snippetTitle: 'scipy/spatial/distance/_distance.py (exact diff)',
    snippet: `  kwargs["VI"] = _convert_to_double(VI)
+ if kwargs["VI"].shape != (n, n):
+     raise ValueError(
+         f"The inverse covariance matrix VI must have shape ({n}, {n}); "
+         f"got {kwargs['VI'].shape}."
+     )
  return kwargs`,
  },
  {
    id: 'OSS-002',
    repo: 'statsmodels/statsmodels',
    prNumber: '#10704',
    prUrl: 'https://github.com/statsmodels/statsmodels/pull/10704',
    notesUrl: 'https://github.com/gr-0x076/work-journal/blob/main/open-source/statsmodels/OSS-002-zero-counts-gof.md',
    subsystem: 'stats.gof · powerdiscrepancy',
    status: 'MERGED',
    date: 'Nov 16, 2026',
    milestone: 'statsmodels 0.15.1 (upcoming)',
    title: 'Handle zero observed counts in powerdiscrepancy via xlogy',
    summary:
      'Replaced raw log-ratio evaluation in stats.gof.powerdiscrepancy (lambd=0 / G-test) with scipy.special.xlogy so zero observed counts return valid statistics instead of NaNs and warnings (GH 10703).',
    snippetTitle: 'statsmodels/stats/gof.py (exact diff)',
    snippet: `  if a == 0:   # log likelihood ratio
-     D_obs = 2*n * np.sum(o/(1.0*nt) * np.log(o/e), axis=axis)
+     D_obs = 2*n * np.sum(special.xlogy(o/(1.0*nt), o/e), axis=axis)`,
  },
  {
    id: 'OSS-008',
    repo: 'matplotlib/matplotlib',
    prNumber: '#32900',
    prUrl: 'https://github.com/matplotlib/matplotlib/pull/32900',
    notesUrl: 'https://github.com/gr-0x076/work-journal/blob/main/open-source/matplotlib/OSS-008-logit-autoscale-overflow.md',
    subsystem: 'scale / ticker · LogitScale & LogitLocator',
    status: 'IN REVIEW',
    date: 'Dec 30, 2026',
    milestone: 'Matplotlib',
    title: 'Fix OverflowError when autoscaling logit axes near 1',
    summary:
      'Clamps upper logit bounds strictly below 1.0 using np.nextafter(1.0, 0.0) when minpos <= 2**-54 prevents 1 - minpos float64 rounding, and overrides LogitLocator.view_limits to clamp margin-expanded limits back inside (0, 1) (closes #32874).',
    snippetTitle: 'lib/matplotlib/ticker.py & scale.py (exact diff)',
    snippet: `// LogitScale.limit_range_for_scale (scale.py)
+ if not np.isfinite(minpos) or minpos <= 0:
      minpos = 1e-7
+ min(1 - minpos, np.nextafter(1.0, 0.0))

// LogitLocator (ticker.py)
+ vmax = min(1 - minpos, np.nextafter(1.0, 0.0))
+ def view_limits(self, dmin, dmax):
+     return self.nonsingular(dmin, dmax)`,
  },
  {
    id: 'OSS-005',
    repo: 'scipy/scipy',
    prNumber: '#26868',
    prUrl: 'https://github.com/scipy/scipy/pull/26868',
    notesUrl: 'https://github.com/gr-0x076/work-journal/blob/main/open-source/scipy/OSS-005-pmean-overflow.md',
    subsystem: 'stats · stats.pmean',
    status: 'IN REVIEW',
    date: 'Open PR',
    milestone: 'SciPy Stats',
    title: 'Prevent overflow & underflow in stats.pmean via extrema scaling',
    summary:
      'Factors out the extrema scale factor before raising values to power p in stats.pmean, preventing spurious intermediate overflow/underflow for large |p| or extreme input magnitudes (gh-26854).',
    snippetTitle: 'scipy/stats/_stats_py.py (exact diff)',
    snippet: `- return _xp_mean(a**float(p), axis=axis, weights=weights)**(1/p)
+ if p > 0:
+     c = xp.max(a, axis=axis)
+     c_keepdims = xp.max(a, axis=axis, keepdims=True)
+ else:
+     c = xp.min(a, axis=axis)
+     c_keepdims = xp.min(a, axis=axis, keepdims=True)
+ finite_nonzero = xp.isfinite(c_keepdims) & (c_keepdims != 0)
+ scale = xp.where(finite_nonzero, c_keepdims, xp.ones_like(c_keepdims))
+ scaled_a = a / scale
+ return c * (_xp_mean(scaled_a**float(p), axis=axis, weights=weights)**(1/p))`,
  },
  {
    id: 'OSS-004',
    repo: 'mwaskom/seaborn',
    prNumber: '#4040',
    prUrl: 'https://github.com/mwaskom/seaborn/pull/4040',
    notesUrl: 'https://github.com/gr-0x076/work-journal/blob/main/open-source/seaborn/OSS-004-duplicate-index-nan.md',
    subsystem: '_base · comp_data',
    status: 'IN REVIEW',
    date: 'Open PR',
    milestone: 'seaborn Core',
    title: 'Fix silent coordinate substitution with duplicate index labels',
    summary:
      'Re-indexes comp_data, col, and converters to a temporary pd.RangeIndex before groupby conversion, then restores orig_index — preventing silent substitution when duplicate labels collide with NaNs.',
    snippetTitle: 'seaborn/_base.py (exact diff excerpt)',
    snippet: `+ orig_index = comp_data.index
+ comp_data.index = pd.RangeIndex(len(comp_data))
  ...
+ col = self.plot_data[var].copy(deep=False)
+ col.index = pd.RangeIndex(len(col))
+ converters = self.converters[var].copy(deep=False)
+ converters.index = pd.RangeIndex(len(converters))
  ...
+ comp_data.index = orig_index`,
  },
  {
    id: 'OSS-007',
    repo: 'arviz-devs/preliz',
    prNumber: '#747',
    prUrl: 'https://github.com/arviz-devs/preliz/pull/747',
    notesUrl: 'https://github.com/gr-0x076/work-journal/blob/main/open-source/preliz/OSS-007-match-moments-kurtosis-review.md',
    subsystem: 'matching · Peer Review (author: M-Colley)',
    status: 'REVIEWED',
    date: 'Reviewed · Merged',
    milestone: 'Peer Review',
    title: 'Review standardized moments, excess kurtosis & zero-variance z_vals',
    summary:
      'Code review on PR #747 (authored by M-Colley) verifying standardized moments/excess kurtosis and catching an eager z_vals zero-variance warning later fixed in commit dc3da1b before merge.',
    snippetTitle: 'Review Notes — PR #747',
    snippet: `// Authored by M-Colley · Reviewed by Mohith GR
// Caught eager (from_dist - mean) / std division warning for std == 0 (fixed in dc3da1b)`,
  },
  {
    id: 'OSS-006',
    repo: 'arviz-devs/preliz',
    prNumber: '#742',
    prUrl: 'https://github.com/arviz-devs/preliz/pull/742',
    notesUrl: 'https://github.com/gr-0x076/work-journal/blob/main/open-source/preliz/OSS-006-mvnormal-interactive-sliders.md',
    subsystem: 'distributions · MvNormal',
    status: 'CLOSED DRAFT',
    date: 'Draft WIP',
    milestone: 'Unmerged Draft',
    title: 'PD-preserving covariance (cov) & precision (tau) interactive sliders',
    summary:
      'Prototype draft PR exploring interactive positive-definite preserving covariance and precision sliders for MvNormal.plot_interactive (closed as unmerged draft WIP).',
    snippetTitle: 'Prototype Concept — Closed Draft',
    snippet: `// Explored SPD-preserving parameterization for interactive MvNormal sliders
// Closed as draft WIP (not merged)`,
  },
];
