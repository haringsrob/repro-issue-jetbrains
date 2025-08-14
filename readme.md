# Nuxt layer monorepo reproduction

This code (you can even ignore laravel in this case) demonstrates an issue in the monorepo usage in phpstorm.

Set it up by running:

`pnpm i` in the root.

Then go to packages/frontend/app/app.vue and check the type of `data`
Or try to autocomplete in the `usePets` composable.

Example of it working (using lsp in neovim):

Neovim:
![neovim](./images/Screenshot%202025-08-14%20at%2011.51.11.png)

Phpstorm:
![phpstrom](./images/Screenshot%202025-08-14%20at%2011.51.04.png)
