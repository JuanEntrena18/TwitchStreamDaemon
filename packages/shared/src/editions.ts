export type AppEdition = 'standard' | 'lite' | 'beta';

export type EditionTabId =
  | 'dashboard'
  | 'tracker'
  | 'kpi'
  | 'security'
  | 'chat'
  | 'mod'
  | 'commands'
  | 'subathon'
  | 'giveaway'
  | 'prediction'
  | 'hud'
  | 'timer'
  | 'scoreboard'
  | 'obs'
  | 'builder'
  | 'config'
  | 'bitrate'
  | 'vertical'
  | 'alertsounds'
  | 'avatars'
  | 'stream-avatar'
  | 'speedrun'
  | 'calendar'
  | 'diary'
  | 'ads'
  | 'vibedaemon';

export interface EditionCapabilities {
  edition: AppEdition;
  displayName: string;
  badgeLabel: string;
  appId: string;
  experimentalFlags: boolean;
  includeSpritesAssets: boolean;
  tabs: Record<EditionTabId, boolean>;
}

const ALL_TABS_ENABLED: Record<EditionTabId, boolean> = {
  dashboard: true,
  tracker: true,
  kpi: true,
  security: true,
  chat: true,
  mod: true,
  commands: true,
  subathon: true,
  giveaway: true,
  prediction: true,
  hud: true,
  timer: true,
  scoreboard: true,
  obs: true,
  builder: true,
  config: true,
  bitrate: true,
  vertical: true,
  alertsounds: true,
  avatars: true,
  'stream-avatar': true,
  speedrun: true,
  calendar: true,
  diary: true,
  ads: true,
  vibedaemon: true,
};

const LITE_TABS: Record<EditionTabId, boolean> = {
  dashboard: true,
  chat: true,
  obs: true,
  giveaway: true,
  prediction: true,
  ads: true,
  config: true,
  // Excluded from Lite for minimal RAM/CPU/disk footprint:
  tracker: false,
  kpi: false,
  security: false,
  mod: false,
  commands: false,
  subathon: false,
  hud: false,
  timer: false,
  scoreboard: false,
  builder: false,
  bitrate: false,
  vertical: false,
  alertsounds: false,
  avatars: false,
  'stream-avatar': false,
  speedrun: false,
  calendar: false,
  diary: false,
  vibedaemon: false,
};

export const EDITION_REGISTRY: Record<AppEdition, EditionCapabilities> = {
  standard: {
    edition: 'standard',
    displayName: 'StreamDaemon',
    badgeLabel: 'Standard',
    appId: 'com.streamdaemon.app',
    experimentalFlags: false,
    includeSpritesAssets: true,
    tabs: ALL_TABS_ENABLED,
  },
  lite: {
    edition: 'lite',
    displayName: 'StreamDaemon Lite',
    badgeLabel: 'Lite',
    appId: 'com.streamdaemon.lite',
    experimentalFlags: false,
    includeSpritesAssets: false,
    tabs: LITE_TABS,
  },
  beta: {
    edition: 'beta',
    displayName: 'StreamDaemon Beta',
    badgeLabel: 'Beta',
    appId: 'com.streamdaemon.beta',
    experimentalFlags: true,
    includeSpritesAssets: true,
    tabs: ALL_TABS_ENABLED,
  },
};

export function parseAppEdition(raw?: string | null): AppEdition {
  const norm = String(raw || '').trim().toLowerCase();
  if (norm === 'lite') return 'lite';
  if (norm === 'beta') return 'beta';
  return 'standard';
}

export function getEditionCapabilities(edition?: AppEdition | string | null): EditionCapabilities {
  return EDITION_REGISTRY[parseAppEdition(edition)];
}

export function isTabEnabledInEdition(tab: string, edition?: AppEdition | string | null): boolean {
  const caps = getEditionCapabilities(edition);
  return Boolean(caps.tabs[tab as EditionTabId]);
}
