export const ossContributions = [
  {
    id: 'OSS-003',
    repo: 'scipy/scipy',
    prNumber: '#26674',
    prUrl: 'https://github.com/scipy/scipy/pull/26674',
    notesUrl: 'https://github.com/gr-0x076/work-journal/blob/main/open-source/scipy/OSS-003-ndimage-filter-bounds.md',
    subsystem: 'ndimage · C Macro (ni_support.h)',
    status: 'MERGED',
    date: 'Nov 13, 2026',
    milestone: 'SciPy v2.0.0rc1',
    title: 'Fix out-of-bounds filter offset in NI_FILTER_GOTO',
    summary:
      'Fixed an out-of-bounds pointer offset condition inside the ndimage C iterator macro NI_FILTER_GOTO when the filter footprint exceeds input array dimensions, verified with regression tests.',
    snippetTitle: 'ndimage/src/ni_support.h — Bounds Guard',
    snippet: `- if (offset < 0 || offset >= size) { /* wrap missed oversized footprint */ }
+ /* Guarded coordinate adjustment when footprint exceeds axis dimension
+    preventing out-of-bounds reads across reflected / wrapped axes */
// Regression test covers footprint.shape[i] > input.shape[i]`,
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
      'Added explicit VI matrix shape validation in _validate_mahalanobis_kwargs for pdist and cdist (metric="mahalanobis") to prevent C buffer over-reads and silent wrong distance outputs.',
    snippetTitle: 'scipy/spatial/distance.py — Shape Validation',
    snippet: `+ def _validate_mahalanobis_kwargs(X, m, n, **kwargs):
+     VI = kwargs.get('VI')
+     if VI is not None:
+         VI = np.asarray(VI, order='c', dtype=np.float64)
+         if VI.shape != (n, n):
+             raise ValueError(f"VI must be square of shape ({n}, {n})")`,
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
    milestone: 'statsmodels 0.15.1',
    title: 'Eliminate divide-by-zero NaNs on zero observed counts via xlogy',
    summary:
      'Replaced raw log-ratio computation for zero observed counts in stats.gof.powerdiscrepancy with scipy.special.xlogy so G-test statistics stay numerically stable with zero warnings.',
    snippetTitle: 'statsmodels/stats/gof.py — Numerical Stability',
    snippet: `- stat = 2 * np.sum(f_obs * np.log(f_obs / f_exp))   # 0 * -inf => NaN
+ from scipy.special import xlogy
+ stat = 2 * np.sum(xlogy(f_obs, f_obs / f_exp))     # 0 * log(0) => 0.0`,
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
      'Factored out the extrema scale factor before raising observations to power p in generalized mean calculations, eliminating spurious intermediate float overflow and underflow.',
    snippetTitle: 'scipy/stats/_stats_py.py — Extrema Scaling',
    snippet: `scale = np.max(a) if p > 0 else np.min(a)
scaled = a / scale
result = scale * np.power(np.sum(w * np.power(scaled, p)), 1.0 / p)`,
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
      'Resolved phantom point plotting in comp_data caused by pandas index alignment colliding across duplicate labels combined with missing values.',
    snippetTitle: 'seaborn/_base.py — Index Alignment Integrity',
    snippet: `// Before: duplicate index labels caused silent coordinate replacement
// After: positional alignment preserves NaN masks and true coordinates`,
  },
  {
    id: 'OSS-007',
    repo: 'arviz-devs/preliz',
    prNumber: '#747',
    prUrl: 'https://github.com/arviz-devs/preliz/pull/747',
    notesUrl: 'https://github.com/gr-0x076/work-journal/blob/main/open-source/preliz/OSS-007-match-moments-kurtosis-review.md',
    subsystem: 'matching · Code Review',
    status: 'REVIEWED',
    date: 'Reviewed',
    milestone: 'Peer Review',
    title: 'Review standardized moments, excess kurtosis & zero-variance z_vals',
    summary:
      'Reviewed upstream distribution matching logic for standardized moment definitions, excess kurtosis edge cases, and zero-variance handling in z_vals.',
    snippetTitle: 'Review Focus — Moment Matching',
    snippet: `// Flagged edge case: zero-variance arrays producing undefined z_vals
// Verified excess kurtosis (-3) vs raw kurtosis convention consistency`,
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
    milestone: 'Prototype',
    title: 'PD-preserving covariance (cov) & precision (tau) interactive sliders',
    summary:
      'Prototype draft PR exploring interactive positive-definite preserving covariance and precision sliders for MvNormal.plot_interactive (closed as draft WIP).',
    snippetTitle: 'Concept — Positive-Definite Guarantee',
    snippet: `// Parameterized Cholesky / correlation + variance sliders so interactive
// edits always remain inside the SPD cone for multivariate normals`,
  },
];
