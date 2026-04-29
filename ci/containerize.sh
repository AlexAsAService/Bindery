#!/usr/bin/env bash
set -euo pipefail

# ---------------------------------------------------------------------------
# containerize.sh
# Wraps `docker buildx build` for the Bindery service.
#
# Usage:
#   ./ci/containerize.sh [OPTIONS]
#
# Options:
#   --tag    <tag>       Image tag (default: bindery:latest)
#   --push               Push image to registry after build
#   --platform <plat>    Target platform(s) (default: linux/amd64)
#                        Example: linux/amd64,linux/arm64
#   --help               Show this help and exit
# ---------------------------------------------------------------------------

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

IMAGE_TAG="bindery:latest"
PUSH=false
PLATFORM="linux/amd64"
DOCKERFILE="${SCRIPT_DIR}/Dockerfile"

usage() {
  grep '^#' "$0" | sed 's/^# \?//'
  exit 0
}

# Parse args
while [[ $# -gt 0 ]]; do
  case "$1" in
    --tag)      IMAGE_TAG="$2"; shift 2 ;;
    --push)     PUSH=true; shift ;;
    --platform) PLATFORM="$2"; shift 2 ;;
    --help|-h)  usage ;;
    *)          echo "Unknown option: $1" >&2; exit 1 ;;
  esac
done

echo "→ Building image: ${IMAGE_TAG}"
echo "  Platform : ${PLATFORM}"
echo "  Dockerfile: ${DOCKERFILE}"
echo "  Context  : ${REPO_ROOT}"

BUILD_ARGS=(
  buildx build
  --platform "${PLATFORM}"
  --file "${DOCKERFILE}"
  --tag "${IMAGE_TAG}"
  "${REPO_ROOT}"
)

if [[ "${PUSH}" == true ]]; then
  BUILD_ARGS+=(--push)
else
  BUILD_ARGS+=(--load)
fi

docker "${BUILD_ARGS[@]}"

echo "✓ Done: ${IMAGE_TAG}"
