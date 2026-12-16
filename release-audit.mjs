// Local, advisory release checks. No file content or network access.
export function auditPaths(paths) {
  if (!Array.isArray(paths) || paths.some(p => typeof p !== 'string')) throw new TypeError('Expected path strings');
  return [...new Set(paths)].sort().flatMap(path => {
    const name = path.split('/').pop().toLowerCase();
    const reasons = [];
    if (/^\.env(?:\.|$)/.test(name) && !/\.(example|sample|template)$/.test(name)) reasons.push('Environment configuration');
    if (/\.(pem|p12|pfx|key)$/.test(name) || /^(id_rsa|id_ed25519|credentials\.json)$/.test(name)) reasons.push('Potential credential material');
    if (path.split('/').includes('.git')) reasons.push('Git metadata');
    return reasons.length ? [{path,reasons}] : [];
  });
}
export function readiness(checks, comparison) {
  if (!Array.isArray(checks) || !checks.length || checks.some(c => !['Pass','Fail','Not run'].includes(c?.status))) throw new TypeError('Invalid checks');
  const failed = checks.filter(c => c.status === 'Fail').length;
  const pending = checks.filter(c => c.status === 'Not run').length;
  const unchanged = comparison?.status === 'Files match';
  return {failed,pending,unchanged,ready:!failed&&!pending&&unchanged};
}
