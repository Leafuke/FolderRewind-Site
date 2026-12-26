import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export const STORE_URL = 'https://apps.microsoft.com/detail/9nwsdgxdqws4';

export default function useRelease() {
  const {siteConfig: {customFields}} = useDocusaurusContext();
  const tag = String(customFields.releaseTag);
  return {
    tag,
    version: tag.replace(/^v/, ''),
    pluginVersion: String(customFields.pluginVersion),
    pluginUrl: 'https://github.com/Leafuke/FolderRewind-Plugin-Minecraft/releases/tag/' + customFields.pluginTag,
    textPlugin: customFields.textPlugin as {version: string; tag: string; api: string},
    url: 'https://github.com/Leafuke/FolderRewind/releases/tag/' + tag,
  };
}
