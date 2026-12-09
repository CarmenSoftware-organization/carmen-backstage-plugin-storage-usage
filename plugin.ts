import { lazy } from 'react';
import { HardDrive } from 'lucide-react';
import type { BackstagePlugin } from '@carmen/backstage-plugin-sdk';

/**
 * Storage Usage plugin — แยกออกมาจาก Licensing (licensing 1.1.0)
 * Split out of Licensing in licensing 1.1.0. Uninstall: drop it from `src/plugins/bundled.ts`.
 * Route and nav row are unchanged, so the sidebar position stays where it was. Its strings
 * (`pages.storageQuota.*`) are core strings shared with the BU storage card, so this plugin has no i18n.
 */
const plugin: BackstagePlugin = {
  id: 'storage_usage',
  name: 'Storage Usage',
  version: '1.0.0',
  routes: [
    {
      path: '/storage-usage',
      component: lazy(() => import('./pages/StorageUsageList')),
      requiredPermission: 'storage_quota.read',
      widePermission: true,
    },
  ],
  nav: [
    { path: '/storage-usage', labelKey: 'nav.storageUsage', icon: HardDrive, permission: 'storage_quota.read', widePermission: true, groupKey: 'navGroup.licenseManagement', order: 50 },
  ],
};

export default plugin;
