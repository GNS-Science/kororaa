# Developer Project setup

This project uses the following:

- yarn 4 (not yarn classic).
- Vite - a replacement for react-create-app.
- Jest testing for basic features.
- Cypress testing for key cross-browser features.

The NSHM project https://github.com/GNS-Science/toshi-nest is a key dependency of Kororaa, providing reusable
UI React conponents. It is published on npmjs as `@gns-science/toshi-nest`; no authentication is required.

If your `~/.yarnrc.yml` still maps the `gns-science` scope to `npm.pkg.github.com`, remove that mapping.

## Set up yarn

- run

```bash
corepack enable
yarn set version berry
yarn install
```

See [README.md](./README.md) for development scripts.
