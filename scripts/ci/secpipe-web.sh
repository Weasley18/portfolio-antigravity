#!/usr/bin/env bash
# The two scans SecPipe's own scripts can't run on a site without Python:
#   Semgrep      sast.sh also runs Bandit, which fails when there is no Python
#   OSV-Scanner  sca.sh needs a requirements.txt; this reads package-lock.json
# Both use SecPipe's lib.sh, so they get the same pinned versions, the same
# reports and the same fail-closed handling as every other scanner.
#
# SEMGREP_BASELINE_REF: on pull requests, report only what the branch adds.
# shellcheck source=/dev/null
source "${SECPIPE_ROOT:?set SECPIPE_ROOT to a SecPipe checkout}/scripts/ci/lib.sh"
cd "$WORKSPACE"

bin=$(python_tools sast)
version=$("$bin/python" -c 'import importlib.metadata as m; print(m.version("semgrep"))')
baseline=()
[[ -n "${SEMGREP_BASELINE_REF:-}" ]] && baseline=(--baseline-commit "$SEMGREP_BASELINE_REF")
run_scanner semgrep semgrep.sarif "0" "$version" -- \
  "$bin/semgrep" scan \
  --config p/javascript --config p/react --config p/owasp-top-ten --config p/secrets --config p/github-actions \
  "${baseline[@]}" --sarif --output "$REPORTS_DIR/semgrep.sarif" \
  --metrics off --disable-version-check --quiet .

run_scanner osv-scanner osv.json "0 1" "$(tool_version osv-scanner)" -- \
  docker_tool osv-scanner scan source --lockfile "$(in_container package-lock.json)" \
  --format json --output "$(in_container "$REPORTS_DIR")/osv.json"
finish
