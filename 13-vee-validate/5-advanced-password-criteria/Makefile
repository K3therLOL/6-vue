NPM=npm

all: init

# Install dependencies
init:
	$(NPM) install

# Start development server
run:
	$(NPM) run dev

clean:
	rm -rf dist
	rm -rf node_modules/.vite

# Full reset
distclean: clean
	rm -rf node_modules
	rm -f package-lock.json

# Reinstall and rebuild
rebuild: distclean init build

.PHONY: all init run build preview test lint format clean distclean rebuild
