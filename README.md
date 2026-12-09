# carmen-backstage-plugin-storage-usage

Storage Usage plugin for [Carmen Blue Backstage](https://github.com/CarmenSoftware-organization/carmen-backstage):
the `/storage-usage` page, storage used against quota for every business unit. Split out of the Licensing plugin
(licensing 1.1.0); route and nav row are unchanged.

Works like a WordPress plugin: production Backstage installs it from a signed `.zip` uploaded on
**/backstage/plugins** (no host rebuild); for development the host mounts this repo as a git submodule.

## Install (production)

From the host checkout: bump `version` in `plugin.ts`, push this repo, then

```bash
bun run plugin:pack storageUsage   # → dist/plugins/carmen-backstage-plugin-storage-usage-<version>.zip (signed)
```

Upload the zip on **/backstage/plugins** as a super admin, turn it on, and reload. When moving from a Licensing zip
older than 1.1.0, upload Licensing 1.1.0 **first**: both plugins claiming `/storage-usage` is refused as a duplicate route.

## Develop in the host (submodule)

```bash
git submodule add https://github.com/CarmenSoftware-organization/carmen-backstage-plugin-storage-usage.git src/plugins/storageUsage
```

The plugin imports the host only through `@carmen/backstage-plugin-sdk`. Register it in the host's
`src/plugins/bundled.ts`. It has no `i18n`: its strings (`pages.storageQuota.*`, `nav.storageUsage`) are core strings.

## Routes

- `/storage-usage` (permission `storage_quota.read`, wide)

## Backend

`storageQuotaService` from the SDK (storage usage list, per-BU measure).
