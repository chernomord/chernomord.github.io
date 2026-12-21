.PHONY: help run preview build verify deploy deploy-dry-run

help:
	@printf '%s\n' 'make run             Start the local Hugo server'
	@printf '%s\n' 'make preview         Build with Typograf and serve the generated site on port 1313'
	@printf '%s\n' 'make build           Build the production site into public/'
	@printf '%s\n' 'make verify          Build with deprecation warnings visible'
	@printf '%s\n' 'make deploy-dry-run  Compare a committed local build with origin/gh-pages'
	@printf '%s\n' 'make deploy          Build committed master and push master and gh-pages'
	@printf '%s\n' 'npm run publish -- <files>  Commit selected files, build, and publish'

run:
	hugo server

preview: build
	python3 -m http.server 1314 --directory public

build:
	hugo --minify
	npm run typograf -- public

verify:
	hugo build --logLevel info
	npm run typograf -- public

deploy:
	./scripts/deploy-gh-pages.sh

deploy-dry-run:
	./scripts/deploy-gh-pages.sh --dry-run
