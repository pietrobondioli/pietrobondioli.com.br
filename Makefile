.DEFAULT_GOAL := help
.PHONY: help dev preview check verify build e2e setup-hooks doctor

help: ## Show available targets
	@grep -E '^[a-zA-Z0-9_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-14s\033[0m %s\n", $$1, $$2}'

dev: ## Start local Astro dev server
	npm run dev

preview: ## Preview the built static site locally
	npm run preview

check: ## Run Biome lint and strict astro typecheck
	npm run check

verify: check ## Run checks, unit tests, and production build audit
	npm run test:unit
	npm run build
	node scripts/audit-dist.mjs

build: ## Build production static site into dist/
	npm run build

e2e: ## Run Playwright E2E smoke tests (uses --reporter=dot in CI)
	@if [ -n "$$CI" ]; then \
		npm run test:e2e -- --reporter=dot; \
	else \
		npm run test:e2e; \
	fi

setup-hooks: ## Install repo git hooks (.githooks/)
	git config core.hooksPath .githooks
	chmod +x .githooks/pre-commit
	@echo "Installed git hooks from .githooks/"

doctor: ## Check local tooling versions and optional security scanners
	@echo "node:     $$(node -v)"
	@echo "npm:      $$(npm -v)"
	@echo "biome:    $$(npx biome --version)"
	@if command -v gitleaks >/dev/null 2>&1; then \
		echo "gitleaks: $$(gitleaks version)"; \
	else \
		echo "gitleaks: MISSING (required by .githooks/pre-commit; install: brew install gitleaks / nix-env -iA nixpkgs.gitleaks)"; \
	fi
